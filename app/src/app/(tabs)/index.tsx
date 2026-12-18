import { Text, View, Pressable } from "react-native";
import { Link } from "expo-router";
import { LogoMark } from "@/components/logo-mark";
import { Screen } from "@/components/screen";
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

export default function HomeScreen() {
  return (
    <Screen>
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

      <Link href="/connect" asChild>
        <Pressable
          accessibilityRole="button"
          style={({ pressed }) => ({
            backgroundColor: pressed ? colors.coralDark : colors.coral,
            borderRadius: radius.pill,
            minHeight: 54,
            alignItems: "center",
            justifyContent: "center",
            paddingHorizontal: spacing.lg,
          })}
        >
          <Text style={type.button}>Připojit Ownit Box</Text>
        </Pressable>
      </Link>

      <View style={{ gap: spacing.xl }}>
        {values.map((value) => (
          <View key={value.title} style={{ gap: spacing.sm }}>
            <Text style={type.principle}>{value.title}</Text>
            <Text style={type.body}>{value.body}</Text>
          </View>
        ))}
      </View>
    </Screen>
  );
}
