import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LogoMark } from "@/components/logo-mark";
import { useOnboardingGate } from "@/lib/onboarding-gate";
import { colors, radius, spacing, type } from "@/theme";

const steps = [
  {
    title: "Ownit Box",
    body: "Praktický učební systém pro sítě a kyberbezpečnost. Spojuje aplikaci s fyzickým zařízením, na kterém si studenti věci opravdu zapojí.",
  },
  {
    title: "Aplikace i bez boxu",
    body: "Teď si můžeš projít úvod a připravit se. Až bude Ownit Box v síti, spojení se objeví na záložce Připojit se.",
  },
  {
    title: "Připraveno do školy",
    body: "Pro gymnázia a střední školy, které nemají síťovou laboratoř. Teorie slouží praxi — v uzavřené síti, bezpečně.",
  },
];

export default function OnboardingScreen() {
  const insets = useSafeAreaInsets();
  const { complete } = useOnboardingGate();
  const [index, setIndex] = useState(0);
  const step = steps[index];
  const last = index === steps.length - 1;

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.paper,
        paddingTop: insets.top + spacing.xl,
        paddingBottom: insets.bottom + spacing.xl,
        paddingHorizontal: spacing.xl,
        justifyContent: "space-between",
      }}
    >
      <View style={{ gap: spacing.xl }}>
        <LogoMark size={64} />
        <View style={{ gap: spacing.md }}>
          <Text style={type.pageTitle}>{step.title}</Text>
          <View
            style={{
              width: 48,
              height: 4,
              borderRadius: radius.pill,
              backgroundColor: colors.coral,
            }}
          />
          <Text style={type.body}>{step.body}</Text>
        </View>
      </View>

      <View style={{ gap: spacing.md }}>
        <View
          style={{
            flexDirection: "row",
            gap: spacing.sm,
            justifyContent: "center",
          }}
        >
          {steps.map((item, i) => (
            <View
              key={item.title}
              style={{
                width: i === index ? 24 : 8,
                height: 8,
                borderRadius: radius.pill,
                backgroundColor: i === index ? colors.coral : colors.idle,
              }}
            />
          ))}
        </View>

        {!last ? (
          <Pressable
            accessibilityRole="button"
            onPress={() => setIndex((value) => value + 1)}
            style={({ pressed }) => ({
              backgroundColor: pressed ? colors.coralDark : colors.coral,
              borderRadius: radius.pill,
              minHeight: 54,
              alignItems: "center",
              justifyContent: "center",
              paddingHorizontal: spacing.lg,
            })}
          >
            <Text style={type.button}>Další</Text>
          </Pressable>
        ) : (
          <>
            <Pressable
              accessibilityRole="button"
              onPress={() => complete()}
              style={({ pressed }) => ({
                backgroundColor: pressed ? colors.coralDark : colors.coral,
                borderRadius: radius.pill,
                minHeight: 54,
                alignItems: "center",
                justifyContent: "center",
                paddingHorizontal: spacing.lg,
              })}
            >
              <Text style={type.button}>Začít</Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              onPress={() => complete()}
              style={{
                minHeight: 44,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Text style={[type.note, { color: colors.plum }]}>Přeskočit</Text>
            </Pressable>
          </>
        )}
      </View>
    </View>
  );
}
