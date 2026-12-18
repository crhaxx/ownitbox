import AsyncStorage from "@react-native-async-storage/async-storage";

const KEY = "ownit.onboarding.done";

export async function readOnboardingDone(): Promise<boolean> {
  const value = await AsyncStorage.getItem(KEY);
  return value === "1";
}

export async function writeOnboardingDone(): Promise<void> {
  await AsyncStorage.setItem(KEY, "1");
}
