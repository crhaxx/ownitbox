import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { Screen } from "@/components/screen";
import { colors, radius, spacing, type } from "@/theme";

const steps = [
  "Zapoj Ownit Box do USB-C.",
  "Počkej, až naskočí displej na desce.",
  "Nech telefon ve stejné Wi-Fi jako box.",
];

export default function ConnectScreen() {
  const [waiting, setWaiting] = useState(false);

  return (
    <Screen>
      <View style={{ gap: spacing.md }}>
        <Text style={type.pageTitle}>Připojit se</Text>
        <Text style={type.body}>
          Ownit Box se v aplikaci objeví, až bude zapnutý ve stejné síti.
          Zatím hardwarové spojení připravujeme — tady uvidíš postup a stav.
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

      <View
        style={{
          gap: spacing.sm,
          padding: spacing.lg,
          borderRadius: radius.md,
          backgroundColor: colors.cream,
        }}
      >
        <Text style={type.principle}>
          {waiting ? "Čekám na box" : "Box není připojený"}
        </Text>
        <Text style={type.note}>
          {waiting
            ? "Aplikace zatím box v síti nehledá. Až bude spojení hotové, stav se tu aktualizuje sám."
            : "Automatické hledání v síti ještě není. Můžeš si označit, že jsi připravený čekat."}
        </Text>
      </View>

      <Pressable
        accessibilityRole="button"
        onPress={() => setWaiting((value) => !value)}
        style={({ pressed }) => ({
          backgroundColor: waiting
            ? pressed
              ? colors.plumLight
              : colors.plum
            : pressed
              ? colors.coralDark
              : colors.coral,
          borderRadius: radius.pill,
          minHeight: 54,
          alignItems: "center",
          justifyContent: "center",
          paddingHorizontal: spacing.lg,
        })}
      >
        <Text style={[type.button, waiting ? { color: colors.white } : null]}>
          {waiting ? "Zrušit čekání" : "Jsem připravený čekat"}
        </Text>
      </Pressable>
    </Screen>
  );
}
