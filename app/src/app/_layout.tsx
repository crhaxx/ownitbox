import { useCallback, useEffect, useMemo, useState } from "react";
import { useFonts } from "expo-font";
import { Stack, useRouter, useSegments } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import {
  Montserrat_400Regular,
  Montserrat_700Bold,
  Montserrat_900Black,
} from "@expo-google-fonts/montserrat";
import {
  readOnboardingDone,
  writeOnboardingDone,
} from "@/lib/onboarding";
import { OnboardingGateContext } from "@/lib/onboarding-gate";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    Montserrat_400Regular,
    Montserrat_700Bold,
    Montserrat_900Black,
  });
  const [ready, setReady] = useState(false);
  const [done, setDone] = useState(false);
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    let cancelled = false;
    readOnboardingDone().then((value) => {
      if (cancelled) return;
      setDone(value);
      setReady(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if ((loaded || error) && ready) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error, ready]);

  useEffect(() => {
    if (!ready || (!loaded && !error)) return;
    const onOnboarding = segments[0] === "onboarding";
    if (!done && !onOnboarding) {
      router.replace("/onboarding");
    } else if (done && onOnboarding) {
      router.replace("/");
    }
  }, [ready, done, segments, loaded, error, router]);

  const complete = useCallback(async () => {
    await writeOnboardingDone();
    setDone(true);
    router.replace("/");
  }, [router]);

  const gate = useMemo(() => ({ done, complete }), [done, complete]);

  if ((!loaded && !error) || !ready) {
    return null;
  }

  return (
    <OnboardingGateContext.Provider value={gate}>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false, animation: "fade" }}>
        <Stack.Screen name="onboarding" />
        <Stack.Screen name="(tabs)" />
      </Stack>
    </OnboardingGateContext.Provider>
  );
}
