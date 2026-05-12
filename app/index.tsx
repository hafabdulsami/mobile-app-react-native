import { Ionicons } from "@expo/vector-icons";
import { Link } from "expo-router";
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const features = [
  { icon: "sparkles-outline", title: "Effortless", desc: "Designed to feel calm and fast." },
  { icon: "shield-checkmark-outline", title: "Private", desc: "End-to-end encrypted by default." },
  { icon: "flash-outline", title: "Powerful", desc: "Smart shortcuts wherever you go." },
] as const;

export default function Landing() {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.root}>
      {/* Decorative background blobs */}
      <View pointerEvents="none" style={styles.bgWrap}>
        <View style={[styles.blob, styles.blobIndigo]} />
        <View style={[styles.blob, styles.blobPink]} />
        <View style={[styles.blob, styles.blobCyan]} />
      </View>

      <View style={[styles.container, { paddingTop: insets.top + 24, paddingBottom: insets.bottom + 24 }]}>
        <Animated.View entering={FadeInDown.duration(600)} style={styles.brandRow}>
          <View style={styles.logoMark}>
            <Text style={styles.logoLetter}>S</Text>
          </View>
          <Text style={styles.brandName}>sami</Text>
        </Animated.View>

        <View style={styles.hero}>
          <Animated.Text entering={FadeInUp.delay(150).duration(700)} style={styles.eyebrow}>
            v1.0 · now in beta
          </Animated.Text>
          <Animated.Text entering={FadeInUp.delay(250).duration(700)} style={styles.title}>
            A calmer way{"\n"}to <Text style={styles.titleAccent}>get things done.</Text>
          </Animated.Text>
          <Animated.Text entering={FadeInUp.delay(400).duration(700)} style={styles.subtitle}>
            One simple, beautiful app to capture your thoughts, plan your day, and stay in flow.
          </Animated.Text>

          <Animated.View entering={FadeInUp.delay(550).duration(700)} style={styles.featureList}>
            {features.map((f, i) => (
              <View key={i} style={styles.feature}>
                <View style={styles.featureIcon}>
                  <Ionicons name={f.icon} size={18} color="#C7D2FE" />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.featureTitle}>{f.title}</Text>
                  <Text style={styles.featureDesc}>{f.desc}</Text>
                </View>
              </View>
            ))}
          </Animated.View>
        </View>

        <Animated.View entering={FadeInUp.delay(700).duration(700)} style={styles.actions}>
          <Link href="/signup" asChild>
            <Pressable style={({ pressed }) => [styles.primaryBtn, pressed && styles.pressed]}>
              <View pointerEvents="none" style={styles.primaryShine} />
              <View pointerEvents="none" style={styles.primaryInnerBorder} />
              <View style={styles.primaryContent}>
                <View style={styles.primarySparkle}>
                  <Ionicons name="sparkles" size={14} color="#FDE68A" />
                </View>
                <Text style={styles.primaryText}>Create account</Text>
                <View style={styles.primaryArrowCircle}>
                  <Ionicons name="arrow-forward" size={15} color="#4338CA" />
                </View>
              </View>
            </Pressable>
          </Link>

          <Link href="/login" asChild>
            <Pressable style={({ pressed }) => [styles.ghostBtn, pressed && styles.ghostPressed, pressed && styles.pressed]}>
              <View pointerEvents="none" style={styles.ghostShine} />
              <View pointerEvents="none" style={styles.ghostInnerBorder} />
              <View style={styles.ghostContent}>
                <View style={styles.ghostIconWrap}>
                  <Ionicons name="person-circle-outline" size={22} color="#C7D2FE" />
                </View>
                <View style={styles.ghostTextWrap}>
                  <Text style={styles.ghostCaption}>Already have an account?</Text>
                  <Text style={styles.ghostLabel}>Sign in</Text>
                </View>
                <View style={styles.ghostArrowChip}>
                  <Ionicons name="arrow-forward" size={14} color="#E0E7FF" />
                </View>
              </View>
            </Pressable>
          </Link>

          <Text style={styles.legal}>
            By continuing, you agree to our <Text style={styles.legalLink}>Terms</Text> and{" "}
            <Text style={styles.legalLink}>Privacy Policy</Text>.
          </Text>
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#07070C" },

  bgWrap: { ...StyleSheet.absoluteFillObject, overflow: "hidden" },
  blob: { position: "absolute", borderRadius: 9999, opacity: 0.35 },
  blobIndigo: {
    width: 420,
    height: 420,
    backgroundColor: "#4F46E5",
    top: -120,
    right: -140,
    opacity: 0.45,
  },
  blobPink: {
    width: 340,
    height: 340,
    backgroundColor: "#DB2777",
    top: 220,
    left: -140,
    opacity: 0.28,
  },
  blobCyan: {
    width: 260,
    height: 260,
    backgroundColor: "#06B6D4",
    bottom: -80,
    right: -60,
    opacity: 0.22,
  },

  container: { flex: 1, paddingHorizontal: 24, justifyContent: "space-between" },

  brandRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  logoMark: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "#6366F1",
    justifyContent: "center",
    alignItems: "center",
  },
  logoLetter: { color: "#fff", fontWeight: "900", fontSize: 18 },
  brandName: { color: "#F5F5F7", fontSize: 18, fontWeight: "700", letterSpacing: 0.2 },

  hero: { flex: 1, justifyContent: "center" },
  eyebrow: {
    color: "#A5B4FC",
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1.4,
    textTransform: "uppercase",
    marginBottom: 14,
  },
  title: {
    color: "#FFFFFF",
    fontSize: 42,
    fontWeight: "800",
    lineHeight: 48,
    letterSpacing: -0.8,
  },
  titleAccent: { color: "#A5B4FC" },
  subtitle: {
    color: "#9CA3AF",
    fontSize: 16,
    lineHeight: 24,
    marginTop: 16,
    marginBottom: 28,
    maxWidth: 340,
  },

  featureList: { gap: 14 },
  feature: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    padding: 14,
    backgroundColor: "rgba(255,255,255,0.04)",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.06)",
  },
  featureIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "rgba(99,102,241,0.18)",
    justifyContent: "center",
    alignItems: "center",
  },
  featureTitle: { color: "#F5F5F7", fontSize: 14, fontWeight: "700" },
  featureDesc: { color: "#9CA3AF", fontSize: 13, marginTop: 2 },

  actions: { gap: 12 },
  primaryBtn: {
    backgroundColor: "#6366F1",
    height: 60,
    borderRadius: 18,
    overflow: "hidden",
    shadowColor: "#6366F1",
    shadowOpacity: 0.55,
    shadowRadius: 22,
    shadowOffset: { width: 0, height: 10 },
    elevation: 8,
  },
  primaryShine: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "55%",
    backgroundColor: "rgba(255,255,255,0.18)",
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
  },
  primaryInnerBorder: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.25)",
  },
  primaryContent: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 18,
    gap: 10,
  },
  primarySparkle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "rgba(253,230,138,0.18)",
    justifyContent: "center",
    alignItems: "center",
  },
  primaryText: { flex: 1, color: "#fff", fontSize: 16, fontWeight: "700", letterSpacing: 0.2 },
  primaryArrowCircle: {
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

  ghostBtn: {
    height: 68,
    borderRadius: 18,
    overflow: "hidden",
    backgroundColor: "rgba(99,102,241,0.10)",
    shadowColor: "#6366F1",
    shadowOpacity: 0.18,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },
  ghostShine: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "55%",
    backgroundColor: "rgba(255,255,255,0.05)",
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
  },
  ghostInnerBorder: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "rgba(165,180,252,0.28)",
  },
  ghostPressed: { backgroundColor: "rgba(99,102,241,0.18)" },
  ghostContent: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    gap: 14,
  },
  ghostIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "rgba(99,102,241,0.22)",
    borderWidth: 1,
    borderColor: "rgba(165,180,252,0.18)",
    justifyContent: "center",
    alignItems: "center",
  },
  ghostTextWrap: { flex: 1 },
  ghostCaption: { color: "#9CA3AF", fontSize: 11, fontWeight: "500", letterSpacing: 0.2 },
  ghostLabel: { color: "#F5F5F7", fontSize: 16, fontWeight: "700", letterSpacing: 0.1, marginTop: 1 },
  ghostArrowChip: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "rgba(99,102,241,0.35)",
    borderWidth: 1,
    borderColor: "rgba(165,180,252,0.30)",
    justifyContent: "center",
    alignItems: "center",
  },

  pressed: { opacity: 0.92, transform: [{ scale: 0.985 }] },
  legal: { color: "#6B7280", fontSize: 12, textAlign: "center", marginTop: 8 },
  legalLink: { color: "#A5B4FC", fontWeight: "600" },
});
