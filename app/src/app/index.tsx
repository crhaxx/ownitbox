import { ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LogoMark } from "@/components/logo-mark";
import { colors, radius, spacing, type } from "@/theme";

const values = [
  {
    title: "Prakticky",
    body: "Každý pojem si student vyzkouší na reálném zařízení. Teorie slouží praxi.",
  },
  {
    title: "Srozumitelně",
    body: "Mluvíme jednoduše. Složité věci vysvětlujeme tak, aby je pochopil i začátečník.",
  },
  {
    title: "Bezpečně",
    body: "Útoky a chyby zkoušíme v uzavřené síti, nikdy na cizí infrastruktuře.",
  },
];

export default function LandingScreen() {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.paper }}
      contentContainerStyle={{
        paddingTop: insets.top + spacing.xxl,
        paddingHorizontal: spacing.xl,
        paddingBottom: insets.bottom + spacing.xxl,
        gap: spacing.xl,
      }}
    >
      <View style={{ gap: spacing.md }}>
        <LogoMark size={72} />
        <Text style={type.wordmark}>Ownit Box</Text>
      </View>

      <View style={{ gap: spacing.md }}>
        <Text style={type.headline}>Nauč se techniku rukama.</Text>
        <View
          style={{
            width: 48,
            height: 4,
            borderRadius: radius.pill,
            backgroundColor: colors.coral,
          }}
        />
        <Text style={type.body}>
          Ownit Box je praktický učební systém pro sítě a kyberbezpečnost. Spojuje
          aplikaci s fyzickým zařízením, na kterém si studenti můžou věci
          opravdu zapojit, rozbít a opravit.
        </Text>
        <Text style={type.note}>
          Pro gymnázia a střední školy, které nemají síťovou laboratoř.
        </Text>
      </View>

      <View style={{ gap: spacing.xl }}>
        {values.map((value) => (
          <View key={value.title} style={{ gap: spacing.sm }}>
            <Text style={type.principle}>{value.title}</Text>
            <Text style={type.body}>{value.body}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}
