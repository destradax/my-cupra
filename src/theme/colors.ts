import { Color } from "expo-router";
import { Platform } from "react-native";

export const colors = {
  label: Platform.select({
    ios: Color.ios.label,
    android: Color.android.dynamic.onSurface,
    default: "#000000",
  })!,
  secondaryLabel: Platform.select({
    ios: Color.ios.secondaryLabel,
    android: Color.android.dynamic.onSurfaceVariant,
    default: "#3c3c43",
  })!,
  separator: Platform.select({
    ios: Color.ios.separator,
    android: Color.android.dynamic.outlineVariant,
    default: "#c6c6c8",
  })!,
  systemBackground: Platform.select({
    ios: Color.ios.systemBackground,
    android: Color.android.dynamic.surface,
    default: "#ffffff",
  })!,
  secondarySystemBackground: Platform.select({
    ios: Color.ios.secondarySystemBackground,
    android: Color.android.dynamic.surfaceVariant,
    default: "#f2f2f7",
  })!,
  systemBlue: Platform.select({
    ios: Color.ios.systemBlue,
    android: Color.android.dynamic.primary,
    default: "#007aff",
  })!,
  systemGray: Platform.select({
    ios: Color.ios.systemGray,
    android: Color.android.dynamic.outline,
    default: "#8e8e93",
  })!,
  systemGray2: Platform.select({
    ios: Color.ios.systemGray2,
    android: Color.android.dynamic.outlineVariant,
    default: "#aeaeb2",
  })!,
  systemGray5: Platform.select({
    ios: Color.ios.systemGray5,
    android: Color.android.dynamic.surfaceVariant,
    default: "#e5e5ea",
  })!,
  white: "#ffffff",
  copper: "#B87333",
  copperLight: "#D1793B",
  copperDark: "#32261E",
};
