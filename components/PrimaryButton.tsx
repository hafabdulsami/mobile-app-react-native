import { colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { ComponentProps, forwardRef } from "react";
import {
  Pressable,
  PressableProps,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from "react-native";

type IconName = ComponentProps<typeof Ionicons>["name"];

type Props = Omit<PressableProps, "style"> & {
  icon: IconName;
  label: string;
  caption?: string;
  style?: StyleProp<ViewStyle>;
};

const PrimaryButton = forwardRef<View, Props>(function PrimaryButton(
  { icon, label, caption, disabled, style, ...rest },
  ref
) {
  return (
    <Pressable
      ref={ref}
      disabled={disabled}
      style={({ pressed }) => [
        styles.btn,
        disabled && styles.disabled,
        pressed && !disabled && styles.pressed,
        style,
      ]}
      {...rest}
    >
      <View pointerEvents="none" style={styles.shine} />
      <View pointerEvents="none" style={styles.innerBorder} />
      <View style={styles.content}>
        <View style={styles.iconBadge}>
          <Ionicons name={icon} size={14} color="#FDE68A" />
        </View>
        <View style={styles.textWrap}>
          {caption ? <Text style={styles.caption}>{caption}</Text> : null}
          <Text style={[styles.label, caption ? styles.labelCompact : null]}>
            {label}
          </Text>
        </View>
        <View style={styles.arrowCircle}>
          <Ionicons name="arrow-forward" size={15} color="#4338CA" />
        </View>
      </View>
    </Pressable>
  );
});

export default PrimaryButton;

const styles = StyleSheet.create({
  btn: {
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
  shine: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "55%",
    backgroundColor: "rgba(255,255,255,0.18)",
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
  },
  innerBorder: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.25)",
  },
  content: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 18,
    gap: 10,
  },
  iconBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "rgba(253,230,138,0.18)",
    justifyContent: "center",
    alignItems: "center",
  },
  textWrap: { flex: 1 },
  caption: {
    color: "rgba(255,255,255,0.75)",
    fontSize: 11,
    fontWeight: "500",
    letterSpacing: 0.2,
  },
  label: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.2,
  },
  labelCompact: { fontSize: 15, marginTop: 1 },
  arrowCircle: {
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
  disabled: {
    backgroundColor: colors.primaryDark,
    opacity: 0.55,
    shadowOpacity: 0,
  },
  pressed: { opacity: 0.92, transform: [{ scale: 0.985 }] },
});
