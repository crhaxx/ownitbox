import { Text, View } from "react-native";
import { Screen } from "@/components/screen";
import { spacing, type } from "@/theme";

const facts = [
  { label: "Zařízení", value: "Ownit HAT 0.2 na Raspberry Pi Zero W nebo Zero 2 W" },
  { label: "Síť", value: "Ethernet 10/100" },
  { label: "Na desce", value: "OLED 128×32, tři tlačítka, USB-C" },
  { label: "Aplikace", value: "1.0.0" },
];

export default function InfoScreen() {
  return (
    <Screen>
      <View style={{ gap: spacing.md }}>
        <Text style={type.pageTitle}>Info</Text>
        <Text style={type.body}>
          Ownit Box je výukový systém pro sítě a kyberbezpečnost. Studenti si
          věci zapojí na skutečném zařízení, ne jen na slajdech.
        </Text>
      </View>

      <View style={{ gap: spacing.lg }}>
        {facts.map((fact) => (
          <View key={fact.label} style={{ gap: spacing.xs }}>
            <Text style={type.note}>{fact.label}</Text>
            <Text selectable style={type.body}>
              {fact.value}
            </Text>
          </View>
        ))}
      </View>
    </Screen>
  );
}
