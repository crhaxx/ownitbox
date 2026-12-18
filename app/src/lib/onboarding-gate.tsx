import { createContext, useContext } from "react";

export type OnboardingGate = {
  done: boolean;
  complete: () => Promise<void>;
};

export const OnboardingGateContext = createContext<OnboardingGate | null>(null);

export function useOnboardingGate(): OnboardingGate {
  const gate = useContext(OnboardingGateContext);
  if (!gate) {
    throw new Error("useOnboardingGate musí být uvnitř OnboardingGateContext");
  }
  return gate;
}
