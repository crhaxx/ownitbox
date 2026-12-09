import { Image } from "expo-image";

export function LogoMark({ size = 40 }: { size?: number }) {
  return (
    <Image
      source={require("../../assets/logo.png")}
      style={{ width: size, height: size }}
      contentFit="contain"
      accessibilityLabel="Ownit Box"
    />
  );
}
