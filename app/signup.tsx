import PrimaryButton from "@/components/PrimaryButton";
import { colors } from "@/constants/theme";
import { signupRequest } from "@/lib/api";
import { Ionicons } from "@expo/vector-icons";
import { Link, router } from "expo-router";
import { useMemo, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type FieldName = "name" | "email" | "password";

function passwordScore(pwd: string): number {
  let score = 0;
  if (pwd.length >= 8) score++;
  if (/[A-Z]/.test(pwd) && /[a-z]/.test(pwd)) score++;
  if (/\d/.test(pwd)) score++;
  if (/[^A-Za-z0-9]/.test(pwd)) score++;
  return score;
}

const STRENGTH_LABELS = ["Too weak", "Weak", "Okay", "Good", "Strong"];
const STRENGTH_COLORS = ["#374151", "#EF4444", "#F59E0B", "#10B981", "#34D399"];

export default function Signup() {
  const insets = useSafeAreaInsets();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [focused, setFocused] = useState<FieldName | null>(null);
  const [accept, setAccept] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const score = useMemo(() => passwordScore(password), [password]);
  const canSubmit =
    name.trim().length > 0 &&
    email.trim().length > 0 &&
    password.length >= 8 &&
    accept &&
    !submitting;

  const handleSignup = async () => {
    if (!canSubmit) return;
    setError(null);
    setSubmitting(true);
    try {
      await signupRequest(name.trim(), email.trim(), password);
      router.replace("/dashboard");
    } catch (e: any) {
      setError(e?.message ?? "Signup failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <View style={styles.root}>
      <View pointerEvents="none" style={styles.bgWrap}>
        <View style={[styles.blob, styles.blobPink]} />
        <View style={[styles.blob, styles.blobIndigo]} />
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={[
            styles.container,
            { paddingTop: insets.top + 8, paddingBottom: insets.bottom + 24 },
          ]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Animated.View entering={FadeInDown.duration(400)}>
            <Pressable
              onPress={() => router.back()}
              hitSlop={12}
              style={styles.backBtn}
            >
              <Ionicons name="chevron-back" size={22} color="#E5E7EB" />
            </Pressable>
          </Animated.View>

          <Animated.View
            entering={FadeInUp.delay(100).duration(500)}
            style={styles.header}
          >
            <Text style={styles.eyebrow}>Get started</Text>
            <Text style={styles.title}>Create your{"\n"}account</Text>
            <Text style={styles.subtitle}>
              Free to use. No credit card required.
            </Text>
          </Animated.View>

          <Animated.View
            entering={FadeInUp.delay(200).duration(500)}
            style={styles.form}
          >
            <View style={styles.field}>
              <Text style={styles.label}>Full name</Text>
              <View
                style={[
                  styles.inputWrap,
                  focused === "name" && styles.inputWrapFocused,
                ]}
              >
                <Ionicons name="person-outline" size={18} color="#9CA3AF" />
                <TextInput
                  value={name}
                  onChangeText={setName}
                  onFocus={() => setFocused("name")}
                  onBlur={() => setFocused(null)}
                  placeholder="Jane Doe"
                  placeholderTextColor="#4B5563"
                  autoCapitalize="words"
                  autoComplete="name"
                  style={styles.input}
                />
              </View>
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Email</Text>
              <View
                style={[
                  styles.inputWrap,
                  focused === "email" && styles.inputWrapFocused,
                ]}
              >
                <Ionicons name="mail-outline" size={18} color="#9CA3AF" />
                <TextInput
                  value={email}
                  onChangeText={setEmail}
                  onFocus={() => setFocused("email")}
                  onBlur={() => setFocused(null)}
                  placeholder="you@example.com"
                  placeholderTextColor="#4B5563"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                  autoComplete="email"
                  style={styles.input}
                />
              </View>
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Password</Text>
              <View
                style={[
                  styles.inputWrap,
                  focused === "password" && styles.inputWrapFocused,
                ]}
              >
                <Ionicons
                  name="lock-closed-outline"
                  size={18}
                  color="#9CA3AF"
                />
                <TextInput
                  value={password}
                  onChangeText={setPassword}
                  onFocus={() => setFocused("password")}
                  onBlur={() => setFocused(null)}
                  placeholder="Create a strong password"
                  placeholderTextColor="#4B5563"
                  secureTextEntry={!showPassword}
                  autoComplete="password-new"
                  style={styles.input}
                />
                <Pressable
                  onPress={() => setShowPassword((s) => !s)}
                  hitSlop={8}
                >
                  <Ionicons
                    name={showPassword ? "eye-off-outline" : "eye-outline"}
                    size={20}
                    color="#9CA3AF"
                  />
                </Pressable>
              </View>

              <View style={styles.strengthRow}>
                {[0, 1, 2, 3].map((i) => (
                  <View
                    key={i}
                    style={[
                      styles.strengthBar,
                      {
                        backgroundColor:
                          i < score ? STRENGTH_COLORS[score] : "#1F2937",
                      },
                    ]}
                  />
                ))}
              </View>
              <Text
                style={[
                  styles.hint,
                  password.length > 0 && { color: STRENGTH_COLORS[score] },
                ]}
              >
                {password.length === 0
                  ? "8+ characters with letters, numbers & symbols."
                  : STRENGTH_LABELS[score]}
              </Text>
            </View>

            <Pressable
              onPress={() => setAccept((a) => !a)}
              style={styles.terms}
            >
              <View style={[styles.checkbox, accept && styles.checkboxOn]}>
                {accept && <Ionicons name="checkmark" size={14} color="#fff" />}
              </View>
              <Text style={styles.termsText}>
                I agree to the <Text style={styles.termsLink}>Terms</Text> and{" "}
                <Text style={styles.termsLink}>Privacy Policy</Text>.
              </Text>
            </Pressable>

            {error ? <Text style={styles.errorText}>{error}</Text> : null}

            <PrimaryButton
              icon="sparkles"
              label={submitting ? "Creating account..." : "Create account"}
              onPress={handleSignup}
              disabled={!canSubmit}
              style={styles.primaryBtnSpacing}
            />

            <View style={styles.divider}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>or sign up with</Text>
              <View style={styles.dividerLine} />
            </View>

            <View style={styles.socialRow}>
              <Pressable
                style={({ pressed }) => [
                  styles.socialBtn,
                  pressed && styles.socialPressed,
                ]}
              >
                <View style={[styles.socialIconWrap, styles.socialIconApple]}>
                  <Ionicons name="logo-apple" size={18} color="#fff" />
                </View>
                <Text style={styles.socialText}>Apple</Text>
              </Pressable>
              <Pressable
                style={({ pressed }) => [
                  styles.socialBtn,
                  pressed && styles.socialPressed,
                ]}
              >
                <View style={[styles.socialIconWrap, styles.socialIconGoogle]}>
                  <Ionicons name="logo-google" size={16} color="#fff" />
                </View>
                <Text style={styles.socialText}>Google</Text>
              </Pressable>
            </View>
          </Animated.View>

          <Animated.View
            entering={FadeInUp.delay(350).duration(500)}
            style={styles.footer}
          >
            <Text style={styles.footerText}>Already have an account? </Text>
            <Link href="/login" replace>
              <Text style={styles.link}>Log in</Text>
            </Link>
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  bgWrap: { ...StyleSheet.absoluteFillObject, overflow: "hidden" },
  blob: { position: "absolute", borderRadius: 9999 },
  blobPink: {
    width: 360,
    height: 360,
    backgroundColor: colors.blob1,
    top: -140,
    left: -140,
    opacity: 0.22,
  },
  blobIndigo: {
    width: 340,
    height: 340,
    backgroundColor: colors.blob2,
    top: 80,
    right: -120,
    opacity: 0.3,
  },

  container: { flexGrow: 1, paddingHorizontal: 24 },

  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "rgba(255,255,255,0.06)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
    justifyContent: "center",
    alignItems: "center",
  },

  header: { marginTop: 28, marginBottom: 24 },
  eyebrow: {
    color: colors.accent,
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1.4,
    textTransform: "uppercase",
    marginBottom: 10,
  },
  title: {
    color: colors.text,
    fontSize: 32,
    fontWeight: "800",
    letterSpacing: -0.6,
    lineHeight: 38,
  },
  subtitle: {
    color: colors.muted,
    fontSize: 15,
    marginTop: 10,
    lineHeight: 22,
  },

  form: { gap: 16 },
  field: { gap: 8 },
  label: { color: colors.text, fontSize: 13, fontWeight: "600" },
  inputWrap: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: "rgba(255,255,255,0.04)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
    paddingHorizontal: 14,
    borderRadius: 14,
    height: 54,
  },
  inputWrapFocused: {
    borderColor: colors.primary,
    backgroundColor: `rgba(16, 185, 129, 0.08)`,
  },
  input: { flex: 1, color: "#fff", fontSize: 15, paddingVertical: 0 },

  strengthRow: { flexDirection: "row", gap: 6, marginTop: 4 },
  strengthBar: {
    flex: 1,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#1F2937",
  },
  hint: { color: "#6B7280", fontSize: 12, marginTop: 4, fontWeight: "500" },

  terms: { flexDirection: "row", alignItems: "center", gap: 10, marginTop: 4 },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: "#374151",
    justifyContent: "center",
    alignItems: "center",
  },
  checkboxOn: { backgroundColor: colors.primary, borderColor: colors.primary },
  termsText: { color: "#D1D5DB", fontSize: 13, flex: 1, lineHeight: 18 },
  termsLink: { color: "#A5B4FC", fontWeight: "600" },

  primaryBtnSpacing: { marginTop: 6 },

  errorText: {
    color: "#FCA5A5",
    fontSize: 13,
    fontWeight: "600",
    backgroundColor: "rgba(239,68,68,0.10)",
    borderWidth: 1,
    borderColor: "rgba(239,68,68,0.30)",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
  },

  divider: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginVertical: 8,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: "rgba(255,255,255,0.08)",
  },
  dividerText: {
    color: "#6B7280",
    fontSize: 12,
    fontWeight: "600",
    letterSpacing: 0.3,
  },

  socialRow: { flexDirection: "row", gap: 12 },
  socialBtn: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
    height: 54,
    borderRadius: 16,
    backgroundColor: "rgba(255,255,255,0.05)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.10)",
  },
  socialPressed: {
    backgroundColor: "rgba(255,255,255,0.09)",
    transform: [{ scale: 0.985 }],
  },
  socialIconWrap: {
    width: 30,
    height: 30,
    borderRadius: 9,
    justifyContent: "center",
    alignItems: "center",
  },
  socialIconApple: { backgroundColor: "rgba(255,255,255,0.12)" },
  socialIconGoogle: { backgroundColor: "rgba(234,67,53,0.85)" },
  socialText: { color: "#F5F5F7", fontSize: 14, fontWeight: "600" },

  footer: { flexDirection: "row", justifyContent: "center", marginTop: 24 },
  footerText: { color: "#9CA3AF", fontSize: 14 },
  link: { color: "#A5B4FC", fontSize: 14, fontWeight: "700" },
});
