import { useEffect } from "react";
import { Platform } from "react-native";
import { useFonts } from "expo-font";
import { NativeTabs } from "expo-router/native-tabs";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import {
  Montserrat_400Regular,
  Montserrat_700Bold,
  Montserrat_900Black,
} from "@expo-google-fonts/montserrat";
import { DockTabs } from "@/components/dock-tabs";
import { colors, font } from "@/theme";

SplashScreen.preventAutoHideAsync();

// iOS: nativní lišta (iOS 26 liquid glass, starší iOS blur).
// Android: plovoucí dock v podobě pilulky, aby lišta vypadala jako iOS.
function IosTabs() {
  return (
    <NativeTabs
      tintColor={colors.coral}
      iconColor={{ default: colors.mauve, selected: colors.plum }}
      blurEffect="systemChromeMaterialLight"
      minimizeBehavior="onScrollDown"
      labelStyle={{
        default: {
          fontFamily: font.regular,
          fontSize: 11,
          color: colors.mauve,
        },
        selected: {
          fontFamily: font.bold,
          fontSize: 11,
          color: colors.plum,
        },
      }}
    >
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Icon
          sf={{ default: "house", selected: "house.fill" }}
          src={require("../../assets/tabs/home.png")}
          renderingMode="template"
        />
        <NativeTabs.Trigger.Label>Domov</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="connect">
        <NativeTabs.Trigger.Icon
          sf={{ default: "link", selected: "link.circle.fill" }}
          src={require("../../assets/tabs/link.png")}
          renderingMode="template"
        />
        <NativeTabs.Trigger.Label>Připojit se</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="info">
        <NativeTabs.Trigger.Icon
          sf={{ default: "info.circle", selected: "info.circle.fill" }}
          src={require("../../assets/tabs/info.png")}
          renderingMode="template"
        />
        <NativeTabs.Trigger.Label>Info</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}

export default function RootLayout() {
  const [loaded, error] = useFonts({
    Montserrat_400Regular,
    Montserrat_700Bold,
    Montserrat_900Black,
  });

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) {
    return null;
  }

  return (
    <>
      <StatusBar style="dark" />
      {Platform.OS === "android" ? <DockTabs /> : <IosTabs />}
    </>
  );
}
