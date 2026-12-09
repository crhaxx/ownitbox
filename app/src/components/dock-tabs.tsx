import { useEffect, useRef } from "react";
import { Animated, Easing, Pressable, StyleSheet, Text, View } from "react-native";
import { Image } from "expo-image";
import {
  Tabs,
  type BottomTabBarProps,
  type BottomTabNavigationOptions,
} from "expo-router/js-tabs";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors, font, radius } from "@/theme";

// Výška docku bez spodního inset. Obrazovky si podle ní nechávají místo.
export const DOCK_HEIGHT = 68;
export const DOCK_GAP = 12;

const icons: Record<string, number> = {
  index: require("../../assets/tabs/home.png"),
  connect: require("../../assets/tabs/link.png"),
  info: require("../../assets/tabs/info.png"),
};

const labels: Record<string, string> = {
  index: "Domov",
  connect: "Připojit se",
  info: "Info",
};

function DockItem({
  name,
  focused,
  onPress,
}: {
  name: string;
  focused: boolean;
  onPress: () => void;
}) {
  const progress = useRef(new Animated.Value(focused ? 1 : 0)).current;

  useEffect(() => {
    Animated.spring(progress, {
      toValue: focused ? 1 : 0,
      useNativeDriver: true,
      speed: 18,
      bounciness: 6,
    }).start();
  }, [focused, progress]);

  const scale = progress.interpolate({ inputRange: [0, 1], outputRange: [0.6, 1] });

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="tab"
      accessibilityState={{ selected: focused }}
      accessibilityLabel={labels[name]}
      style={styles.item}
    >
      <Animated.View
        pointerEvents="none"
        style={[styles.pill, { opacity: progress, transform: [{ scale }] }]}
      />
      <Image
        source={icons[name]}
        tintColor={focused ? colors.plum : colors.mauve}
        style={styles.icon}
      />
      <Text
        style={[
          styles.label,
          focused ? styles.labelFocused : styles.labelIdle,
        ]}
        numberOfLines={1}
      >
        {labels[name]}
      </Text>
    </Pressable>
  );
}

function Dock({ state, navigateToTab }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      pointerEvents="box-none"
      style={[styles.wrap, { bottom: insets.bottom + DOCK_GAP }]}
    >
      <View style={styles.dock}>
        {state.routes.map((route, index) => {
          const focused = state.index === index;
          return (
            <DockItem
              key={route.key}
              name={route.name}
              focused={focused}
              onPress={() => navigateToTab(route.key)}
            />
          );
        })}
      </View>
    </View>
  );
}

// Přechod mezi záložkami: nová stránka se krátce prolne a jemně dojede ze strany
// směru, kterým se přepíná (-1 vlevo, 1 vpravo), s mírným zvětšením.
type SceneStyleInterpolator = NonNullable<
  BottomTabNavigationOptions["sceneStyleInterpolator"]
>;
type TransitionSpec = NonNullable<BottomTabNavigationOptions["transitionSpec"]>;

const sceneStyleInterpolator: SceneStyleInterpolator = ({ current }) => ({
  sceneStyle: {
    opacity: current.progress.interpolate({
      inputRange: [-1, -0.35, 0, 0.35, 1],
      outputRange: [0, 0, 1, 0, 0],
    }),
    transform: [
      {
        translateX: current.progress.interpolate({
          inputRange: [-1, 0, 1],
          outputRange: [-28, 0, 28],
        }),
      },
      {
        scale: current.progress.interpolate({
          inputRange: [-1, 0, 1],
          outputRange: [0.97, 1, 0.97],
        }),
      },
    ],
  },
});

const transitionSpec: TransitionSpec = {
  animation: "timing",
  config: { duration: 320, easing: Easing.out(Easing.cubic) },
};

export function DockTabs() {
  return (
    <Tabs
      tabBar={(props) => <Dock {...props} />}
      screenOptions={{
        headerShown: false,
        sceneStyleInterpolator,
        transitionSpec,
        sceneStyle: { backgroundColor: colors.paper },
      }}
    >
      <Tabs.Screen name="index" />
      <Tabs.Screen name="connect" />
      <Tabs.Screen name="info" />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: "absolute",
    left: 20,
    right: 20,
  },
  dock: {
    height: DOCK_HEIGHT,
    flexDirection: "row",
    alignItems: "center",
    padding: 6,
    borderRadius: radius.pill,
    backgroundColor: "rgba(255,255,255,0.96)",
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.idle,
    elevation: 14,
    shadowColor: colors.plum,
  },
  item: {
    flex: 1,
    height: "100%",
    alignItems: "center",
    justifyContent: "center",
    gap: 3,
  },
  pill: {
    ...StyleSheet.absoluteFill,
    borderRadius: radius.pill,
    backgroundColor: colors.cream,
  },
  icon: {
    width: 24,
    height: 24,
  },
  label: {
    fontSize: 11,
    lineHeight: 14,
  },
  labelIdle: {
    fontFamily: font.regular,
    color: colors.mauve,
  },
  labelFocused: {
    fontFamily: font.bold,
    color: colors.plum,
  },
});
