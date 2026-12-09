import { Platform, ScrollView, type ScrollViewProps } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors, spacing } from "@/theme";
import { DOCK_GAP, DOCK_HEIGHT } from "./dock-tabs";

export function Screen({ children, ...rest }: ScrollViewProps) {
  const insets = useSafeAreaInsets();
  // iOS: horní inset řeší contentInsetAdjustmentBehavior u Native Tabs.
  // Android: status bar a notch musíme odsadit sami (Native Tabs bere jen spodní inset).
  const top =
    Platform.OS === "android" ? insets.top + spacing.lg : spacing.lg;
  // Na Androidu plave dock nad obsahem, tak mu necháme místo na konci scrollu.
  const bottom =
    Platform.OS === "android"
      ? insets.bottom + DOCK_HEIGHT + DOCK_GAP + spacing.lg
      : spacing.xxl;
  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.paper }}
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={{
        paddingHorizontal: spacing.xl,
        paddingTop: top,
        paddingBottom: bottom,
        gap: spacing.xl,
      }}
      {...rest}
    >
      {children}
    </ScrollView>
  );
}
