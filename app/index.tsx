import AuthedPanel from "@/components/AuthedPanel";
import CTA from "@/components/CTA";
import FeatureCard from "@/components/FeatureCard";
import { colors } from "@/constants/theme";
import { useAuth } from "@/lib/api";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const features = [
  {
    icon: "person-outline",
    title: "Personalized plans",
    desc: "Workout & nutrition tailored to you.",
  },
  {
    icon: "barbell-outline",
    title: "Adaptive workouts",
    desc: "Workouts that evolve with your progress.",
  },
  {
    icon: "stats-chart-outline",
    title: "Progress insights",
    desc: "Clear metrics and weekly performance reports.",
  },
] as const;

export default function Landing() {
  const insets = useSafeAreaInsets();
  const { isAuthenticated } = useAuth();

  return (
    <View style={styles.root}>
      {/* Decorative background blobs */}
      <View pointerEvents="none" style={styles.bgWrap}>
        <View style={[styles.blob, styles.blobGreen]} />
        <View style={[styles.blob, styles.blobCyan]} />
        <View style={[styles.blob, styles.blobOrange]} />
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.container,
          { paddingTop: insets.top + 24, paddingBottom: insets.bottom + 24 },
        ]}
        showsVerticalScrollIndicator={false}
        bounces
      >
        <Animated.View
          entering={FadeInDown.duration(600)}
          style={styles.brandRow}
        >
          <View style={[styles.logoMark, { backgroundColor: colors.primary }]}>
            <Text style={styles.logoLetter}>S</Text>
          </View>
          <Text style={styles.brandName}>Sami Fit</Text>
        </Animated.View>

        <View style={styles.hero}>
          <Animated.Text
            entering={FadeInUp.delay(150).duration(700)}
            style={styles.eyebrow}
          >
            Beta · Personalized fitness
          </Animated.Text>
          <Animated.Text
            entering={FadeInUp.delay(250).duration(700)}
            style={styles.title}
          >
            Train smarter,{"\n"}live healthier with{" "}
            <Text style={styles.titleAccent}>personalized plans.</Text>
          </Animated.Text>
          <Animated.Text
            entering={FadeInUp.delay(400).duration(700)}
            style={styles.subtitle}
          >
            Adaptive workouts, tailored nutrition, and clear progress tracking
            to help you reach goals faster.
          </Animated.Text>

          <Animated.View
            entering={FadeInUp.delay(550).duration(700)}
            style={styles.featureList}
          >
            {features.map((f, i) => (
              <FeatureCard
                key={i}
                icon={f.icon}
                title={f.title}
                desc={f.desc}
              />
            ))}
          </Animated.View>
        </View>

        <Animated.View entering={FadeInUp.delay(700).duration(700)}>
          {isAuthenticated ? <AuthedPanel /> : <CTA />}
        </Animated.View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },

  bgWrap: { ...StyleSheet.absoluteFillObject, overflow: "hidden" },
  blob: { position: "absolute", borderRadius: 9999, opacity: 0.35 },
  blobGreen: {
    width: 420,
    height: 420,
    backgroundColor: colors.blob1,
    top: -120,
    right: -140,
    opacity: 0.45,
  },
  blobCyan: {
    width: 340,
    height: 340,
    backgroundColor: colors.blob2,
    top: 220,
    left: -140,
    opacity: 0.28,
  },
  blobOrange: {
    width: 260,
    height: 260,
    backgroundColor: colors.blob3,
    bottom: -80,
    right: -60,
    opacity: 0.22,
  },

  scroll: { flex: 1 },
  container: {
    flexGrow: 1,
    paddingHorizontal: 24,
    gap: 24,
  },

  brandRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  logoMark: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  logoLetter: { color: "#fff", fontWeight: "900", fontSize: 18 },
  brandName: {
    color: "#F5F5F7",
    fontSize: 18,
    fontWeight: "700",
    letterSpacing: 0.2,
  },

  hero: {},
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
  titleAccent: { color: colors.accent },
  subtitle: {
    color: "#9CA3AF",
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
    backgroundColor: "rgba(16,185,129,0.18)",
    justifyContent: "center",
    alignItems: "center",
  },
  featureTitle: { color: "#F5F5F7", fontSize: 14, fontWeight: "700" },
  featureDesc: { color: "#9CA3AF", fontSize: 13, marginTop: 2 },

  actions: { gap: 12 },

  pressed: { opacity: 0.92, transform: [{ scale: 0.985 }] },
  legal: {
    color: colors.muted,
    fontSize: 12,
    textAlign: "center",
    marginTop: 8,
  },
  legalLink: { color: colors.accent, fontWeight: "600" },
});
