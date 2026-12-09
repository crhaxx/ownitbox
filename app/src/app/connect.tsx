import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { Screen } from "@/components/screen";
import { colors, radius, spacing, type } from "@/theme";

const steps = [
  "Zapoj Ownit Box do USB-C.",
  "Počkej, až naskočí displej na desce.",
  "Nech telefon ve stejné síti jako box.",
];

export default function ConnectScreen() {
  const [sameNetwork, setSameNetwork] = useState(false);

  return (
    <Screen>
      <View style={{ gap: spacing.md }}>
        <Text style={type.pageTitle}>Připojit se</Text>
        <Text style={type.body}>
          Ownit Box sedí ve tvé síti. Až ho zapneš a telefon bude ve stejné
          Wi-Fi, spojení se ukáže tady.
        </Text>
      </View>

      <View style={{ gap: spacing.md }}>
        {steps.map((step, index) => (
          <View
            key={step}
            style={{ flexDirection: "row", gap: spacing.md, alignItems: "flex-start" }}
          >
            <Text style={[type.principle, { color: colors.coral, fontVariant: ["tabular-nums"] }]}>
              {index + 1}
            </Text>
            <Text style={[type.body, { flex: 1 }]}>{step}</Text>
          </View>
        ))}
      </View>

      <View style={{ gap: spacing.md }}>
        <Text style={type.note}>
          {sameNetwork
            ? "Jsi ve stejné síti. Až box odpoví, spojení se ukáže tady."
            : "Nejdřív buď ve stejné síti jako Ownit Box."}
        </Text>
        <Pressable
          accessibilityRole="button"
          onPress={() => setSameNetwork((value) => !value)}
          style={({ pressed }) => ({
            backgroundColor: pressed ? colors.coralDark : colors.coral,
            borderRadius: radius.pill,
            minHeight: 54,
            alignItems: "center",
            justifyContent: "center",
            paddingHorizontal: spacing.lg,
          })}
        >
          <Text style={type.button}>
            {sameNetwork ? "Zrušit" : "Jsem ve stejné síti"}
          </Text>
        </Pressable>
      </View>
    </Screen>
  );
}
