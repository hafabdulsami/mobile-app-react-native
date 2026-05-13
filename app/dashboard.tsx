import { colors } from "@/constants/theme";
import { logout, useAuth } from "@/lib/api";
import { Ionicons } from "@expo/vector-icons";
import { Redirect, router } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const stats = [
  { icon: "flame-outline", label: "Streak", value: "5 days" },
  { icon: "barbell-outline", label: "Workouts", value: "12" },
  { icon: "trending-up-outline", label: "PRs this week", value: "3" },
] as const;

const upcoming = [
  {
    icon: "barbell-outline",
    title: "Upper body strength",
    meta: "Today · 45 min",
  },
  {
    icon: "walk-outline",
    title: "Recovery walk",
    meta: "Tomorrow · 30 min",
  },
  {
    icon: "nutrition-outline",
    title: "Meal plan refresh",
    meta: "Friday",
  },
] as const;

export default function Dashboard() {
  const insets = useSafeAreaInsets();
  const { user, isAuthenticated, loading } = useAuth();
  const [signingOut, setSigningOut] = useState(false);

  if (loading && !isAuthenticated) {
    return (
      <View style={[styles.root, styles.center]}>
        <ActivityIndicator color={colors.primary} size="large" />
      </View>
    );
  }

  if (!isAuthenticated) {
    return <Redirect href="/login" />;
  }

  const firstName = user?.name?.split(" ")[0] ?? "there";

  const handleLogout = async () => {
    setSigningOut(true);
    try {
      await logout();
      router.replace("/");
    } finally {
      setSigningOut(false);
    }
  };

  return (
    <View style={styles.root}>
      <View pointerEvents="none" style={styles.bgWrap}>
        <View style={[styles.blob, styles.blobGreen]} />
        <View style={[styles.blob, styles.blobCyan]} />
      </View>

      <ScrollView
        contentContainerStyle={[
          styles.container,
          { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 24 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View
          entering={FadeInDown.duration(500)}
          style={styles.headerRow}
        >
          <View style={{ flex: 1 }}>
            <Text style={styles.eyebrow}>Dashboard</Text>
            <Text style={styles.title}>Hey {firstName} 👋</Text>
            <Text style={styles.subtitle}>
              Here&apos;s how this week is shaping up.
            </Text>
          </View>
          <Pressable
            onPress={handleLogout}
            disabled={signingOut}
            hitSlop={8}
            style={({ pressed }) => [
              styles.logoutBtn,
              signingOut && styles.disabled,
              pressed && !signingOut && styles.pressed,
            ]}
          >
            <Ionicons name="log-out-outline" size={18} color="#FCA5A5" />
          </Pressable>
        </Animated.View>

        <Animated.View
          entering={FadeInUp.delay(120).duration(500)}
          style={styles.statsRow}
        >
          {stats.map((s) => (
            <View key={s.label} style={styles.statCard}>
              <View style={styles.statIcon}>
                <Ionicons
                  name={s.icon as any}
                  size={18}
                  color={colors.primary}
                />
              </View>
              <Text style={styles.statValue}>{s.value}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </Animated.View>

        <Animated.View
          entering={FadeInUp.delay(220).duration(500)}
          style={styles.section}
        >
          <Text style={styles.sectionTitle}>Coming up</Text>
          <View style={{ gap: 12 }}>
            {upcoming.map((u, i) => (
              <View key={i} style={styles.upcomingCard}>
                <View style={styles.upcomingIcon}>
                  <Ionicons
                    name={u.icon as any}
                    size={20}
                    color={colors.accent}
                  />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.upcomingTitle}>{u.title}</Text>
                  <Text style={styles.upcomingMeta}>{u.meta}</Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color="#6B7280" />
              </View>
            ))}
          </View>
        </Animated.View>

        <Animated.View
          entering={FadeInUp.delay(320).duration(500)}
          style={styles.accountCard}
        >
          <View style={styles.avatar}>
            <Ionicons name="person" size={22} color="#fff" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.accountName}>{user?.name}</Text>
            <Text style={styles.accountEmail}>{user?.email}</Text>
          </View>
        </Animated.View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  center: { justifyContent: "center", alignItems: "center" },

  bgWrap: { ...StyleSheet.absoluteFillObject, overflow: "hidden" },
  blob: { position: "absolute", borderRadius: 9999 },
  blobGreen: {
    width: 360,
    height: 360,
    backgroundColor: colors.blob1,
    top: -140,
    right: -120,
    opacity: 0.28,
  },
  blobCyan: {
    width: 260,
    height: 260,
    backgroundColor: colors.blob2,
    bottom: -100,
    left: -80,
    opacity: 0.18,
  },

  container: {
    flexGrow: 1,
    paddingHorizontal: 24,
    gap: 24,
  },

  headerRow: { flexDirection: "row", alignItems: "flex-start", gap: 12 },
  eyebrow: {
    color: colors.accent,
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1.4,
    textTransform: "uppercase",
    marginBottom: 8,
  },
  title: {
    color: colors.text,
    fontSize: 30,
    fontWeight: "800",
    letterSpacing: -0.5,
  },
  subtitle: {
    color: colors.muted,
    fontSize: 14,
    marginTop: 6,
    lineHeight: 20,
  },

  logoutBtn: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: "rgba(239,68,68,0.10)",
    borderWidth: 1,
    borderColor: "rgba(239,68,68,0.30)",
    justifyContent: "center",
    alignItems: "center",
  },
  disabled: { opacity: 0.55 },
  pressed: { opacity: 0.85, transform: [{ scale: 0.97 }] },

  statsRow: { flexDirection: "row", gap: 12 },
  statCard: {
    flex: 1,
    padding: 14,
    backgroundColor: "rgba(255,255,255,0.04)",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.06)",
    gap: 8,
  },
  statIcon: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: "rgba(16,185,129,0.18)",
    justifyContent: "center",
    alignItems: "center",
  },
  statValue: { color: colors.text, fontSize: 18, fontWeight: "800" },
  statLabel: { color: colors.muted, fontSize: 12, fontWeight: "600" },

  section: { gap: 14 },
  sectionTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.1,
  },
  upcomingCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    padding: 14,
    backgroundColor: "rgba(255,255,255,0.04)",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.06)",
  },
  upcomingIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "rgba(6,182,212,0.16)",
    justifyContent: "center",
    alignItems: "center",
  },
  upcomingTitle: { color: colors.text, fontSize: 14, fontWeight: "700" },
  upcomingMeta: { color: colors.muted, fontSize: 12, marginTop: 2 },

  accountCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    padding: 16,
    backgroundColor: "rgba(16,185,129,0.10)",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "rgba(16,185,129,0.30)",
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.primary,
    justifyContent: "center",
    alignItems: "center",
  },
  accountName: { color: colors.text, fontSize: 15, fontWeight: "700" },
  accountEmail: { color: colors.muted, fontSize: 13, marginTop: 2 },
});
