import PrimaryButton from "@/components/PrimaryButton";
import { colors } from "@/constants/theme";
import { Link } from "expo-router";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function CTA() {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.actions,
        { paddingBottom: Math.max(insets.bottom + 12, 16) },
      ]}
    >
      <Link href="/signup" asChild>
        <PrimaryButton icon="sparkles" label="Sign up" />
      </Link>

      <Link href="/login" asChild>
        <PrimaryButton
          icon="log-in-outline"
          caption="Already have an account?"
          label="Sign in"
        />
      </Link>

      <Text style={styles.legal}>
        By continuing, you agree to our{" "}
        <Text style={styles.legalLink}>Terms</Text> and{" "}
        <Text style={styles.legalLink}>Privacy Policy</Text>.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  actions: { gap: 12, width: "100%" },
  legal: {
    color: colors.muted,
    fontSize: 12,
    textAlign: "center",
    marginTop: 8,
  },
  legalLink: { color: colors.accent, fontWeight: "600" },
});
