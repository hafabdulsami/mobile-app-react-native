import { colors } from "@/constants/theme";
import { logout, useAuth } from "@/lib/api";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function AuthedPanel() {
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  const [signingOut, setSigningOut] = useState(false);

  const handleLogout = async () => {
    setSigningOut(true);
    try {
      await logout();
    } finally {
      setSigningOut(false);
    }
  };

  const displayName = user?.name?.split(" ")[0] ?? "there";

  return (
    <View
      style={[
        styles.wrap,
        { paddingBottom: Math.max(insets.bottom + 12, 16) },
      ]}
    >
      <View style={styles.card}>
        <View style={styles.avatar}>
          <Ionicons name="person" size={22} color="#fff" />
        </View>
        <View style={styles.textWrap}>
          <Text style={styles.caption}>Signed in</Text>
          <Text style={styles.name}>Welcome back, {displayName}</Text>
          {user?.email ? <Text style={styles.email}>{user.email}</Text> : null}
        </View>
      </View>

      <Pressable
        onPress={() => router.push("/dashboard")}
        style={({ pressed }) => [
          styles.dashboardBtn,
          pressed && styles.pressed,
        ]}
      >
        <View pointerEvents="none" style={styles.dashboardShine} />
        <View pointerEvents="none" style={styles.dashboardInnerBorder} />
        <View style={styles.dashboardContent}>
          <View style={styles.dashboardIconBadge}>
            <Ionicons name="grid-outline" size={14} color="#FDE68A" />
          </View>
          <Text style={styles.dashboardText}>Open dashboard</Text>
          <View style={styles.dashboardArrow}>
            <Ionicons name="arrow-forward" size={15} color="#4338CA" />
          </View>
        </View>
      </Pressable>

      <Pressable
        onPress={handleLogout}
        disabled={signingOut}
        style={({ pressed }) => [
          styles.logoutBtn,
          signingOut && styles.disabled,
          pressed && !signingOut && styles.pressed,
        ]}
      >
        <Ionicons name="log-out-outline" size={18} color="#FCA5A5" />
        <Text style={styles.logoutText}>
          {signingOut ? "Logging out..." : "Log out"}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 12, width: "100%" },
  card: {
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
  textWrap: { flex: 1 },
  caption: {
    color: "rgba(255,255,255,0.65)",
    fontSize: 11,
    fontWeight: "600",
    letterSpacing: 1.2,
    textTransform: "uppercase",
  },
  name: {
    color: colors.text,
    fontSize: 16,
    fontWeight: "700",
    marginTop: 2,
  },
  email: {
    color: colors.muted,
    fontSize: 13,
    marginTop: 2,
  },

  dashboardBtn: {
    backgroundColor: colors.primary,
    height: 60,
    borderRadius: 18,
    overflow: "hidden",
    shadowColor: colors.primary,
    shadowOpacity: 0.55,
    shadowRadius: 22,
    shadowOffset: { width: 0, height: 10 },
    elevation: 8,
  },
  dashboardShine: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "55%",
    backgroundColor: "rgba(255,255,255,0.18)",
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
  },
  dashboardInnerBorder: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.25)",
  },
  dashboardContent: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 18,
    gap: 10,
  },
  dashboardIconBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "rgba(253,230,138,0.18)",
    justifyContent: "center",
    alignItems: "center",
  },
  dashboardText: {
    flex: 1,
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.2,
  },
  dashboardArrow: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.18,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },

  logoutBtn: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    height: 52,
    borderRadius: 16,
    backgroundColor: "rgba(239,68,68,0.10)",
    borderWidth: 1,
    borderColor: "rgba(239,68,68,0.30)",
  },
  logoutText: { color: "#FCA5A5", fontSize: 15, fontWeight: "700" },
  disabled: { opacity: 0.55 },
  pressed: { opacity: 0.85, transform: [{ scale: 0.985 }] },
});
