import Constants from "expo-constants";
import * as SecureStore from "expo-secure-store";
import { useEffect, useState } from "react";
import { Platform } from "react-native";

function resolveBaseUrl(): string {
  const fromEnv = process.env.EXPO_PUBLIC_API_URL;
  if (fromEnv) return fromEnv;

  const hostUri =
    (Constants.expoConfig as any)?.hostUri ??
    (Constants as any).expoGoConfig?.hostUri ??
    (Constants.manifest as any)?.debuggerHost;

  const host = hostUri?.split(":")[0];
  if (host) return `http://${host}:8000`;

  return Platform.OS === "android"
    ? "http://10.0.2.2:8000"
    : "http://localhost:8000";
}

export const API_URL = resolveBaseUrl();

const TOKEN_KEY = "sami_auth_token";
const USER_KEY = "sami_auth_user";

export type User = {
  id: string;
  name: string;
  email: string;
  created_at: string;
};

export type AuthResponse = {
  access_token: string;
  token_type: string;
  user: User;
};

let _token: string | null = null;
let _user: User | null = null;
let _restored = false;
let _loading = true;

const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((fn) => fn());
}

export function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

export function getToken() {
  return _token;
}

export function getUser() {
  return _user;
}

export function isAuthenticated() {
  return _token != null && _user != null;
}

async function persist(token: string, user: User) {
  try {
    await SecureStore.setItemAsync(TOKEN_KEY, token);
    await SecureStore.setItemAsync(USER_KEY, JSON.stringify(user));
  } catch {
    // Best-effort: failure to persist shouldn't break sign-in flow.
  }
}

async function unpersist() {
  try {
    await SecureStore.deleteItemAsync(TOKEN_KEY);
    await SecureStore.deleteItemAsync(USER_KEY);
  } catch {
    // ignore
  }
}

function setAuth(token: string, user: User) {
  _token = token;
  _user = user;
  notify();
}

function clearAuthState() {
  _token = null;
  _user = null;
  notify();
}

async function authedFetch(path: string, init: RequestInit = {}) {
  const headers: Record<string, string> = {
    Accept: "application/json",
    ...(init.headers as Record<string, string> | undefined),
  };
  if (_token) headers.Authorization = `Bearer ${_token}`;
  return fetch(`${API_URL}${path}`, { ...init, headers });
}

async function postJson<T>(path: string, body: unknown): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${API_URL}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(body),
    });
  } catch {
    throw new Error(
      `Couldn't reach the server at ${API_URL}. Is the backend running?`
    );
  }

  const data = await res.json().catch(() => ({}) as any);
  if (!res.ok) {
    const detail = (data as any)?.detail;
    if (Array.isArray(detail) && detail[0]?.msg) {
      throw new Error(detail[0].msg);
    }
    if (typeof detail === "string") throw new Error(detail);
    throw new Error("Something went wrong. Please try again.");
  }
  return data as T;
}

export async function signupRequest(
  name: string,
  email: string,
  password: string,
  remember: boolean = true
): Promise<AuthResponse> {
  const res = await postJson<AuthResponse>("/auth/signup", {
    name,
    email,
    password,
  });
  setAuth(res.access_token, res.user);
  if (remember) await persist(res.access_token, res.user);
  return res;
}

export async function loginRequest(
  email: string,
  password: string,
  remember: boolean = true
): Promise<AuthResponse> {
  const res = await postJson<AuthResponse>("/auth/login", { email, password });
  setAuth(res.access_token, res.user);
  if (remember) await persist(res.access_token, res.user);
  return res;
}

export async function logout() {
  clearAuthState();
  await unpersist();
}

export async function restoreAuth(): Promise<User | null> {
  if (_restored) return _user;
  _restored = true;

  try {
    const [token, userJson] = await Promise.all([
      SecureStore.getItemAsync(TOKEN_KEY),
      SecureStore.getItemAsync(USER_KEY),
    ]);

    // If the user already signed in (or signed up) while we were reading
    // SecureStore, don't clobber that fresh in-memory session with stale data.
    if (_token && _user) return _user;

    if (!token || !userJson) return null;

    _token = token;
    try {
      _user = JSON.parse(userJson) as User;
    } catch {
      _user = null;
    }
    notify();

    // Verify with the server (handles expired/revoked tokens).
    try {
      const res = await authedFetch("/auth/me");
      if (res.ok) {
        const fresh = (await res.json()) as User;
        _user = fresh;
        await SecureStore.setItemAsync(USER_KEY, JSON.stringify(fresh));
        notify();
        return fresh;
      }
      if (res.status === 401) {
        await logout();
        return null;
      }
    } catch {
      // Network blip — keep the cached session; user can still retry actions.
    }

    return _user;
  } catch {
    return null;
  } finally {
    _loading = false;
    notify();
  }
}

export function useAuth() {
  const [, force] = useState(0);
  useEffect(() => subscribe(() => force((n) => n + 1)), []);
  return {
    user: _user,
    token: _token,
    isAuthenticated: _token != null && _user != null,
    loading: _loading,
  };
}
