import { colors } from "./colors";

export const font = {
  black: "Montserrat_900Black",
  bold: "Montserrat_700Bold",
  regular: "Montserrat_400Regular",
} as const;

export const type = {
  wordmark: {
    fontFamily: font.black,
    fontSize: 36,
    lineHeight: 42,
    color: colors.plum,
  },
  headline: {
    fontFamily: font.bold,
    fontSize: 32,
    lineHeight: 38,
    color: colors.plum,
  },
  pageTitle: {
    fontFamily: font.bold,
    fontSize: 28,
    lineHeight: 34,
    color: colors.plum,
  },
  button: {
    fontFamily: font.bold,
    fontSize: 17,
    lineHeight: 22,
    color: colors.plum,
  },
  body: {
    fontFamily: font.regular,
    fontSize: 16,
    lineHeight: 24,
    color: colors.plum,
  },
  principle: {
    fontFamily: font.bold,
    fontSize: 18,
    lineHeight: 24,
    color: colors.plum,
  },
  note: {
    fontFamily: font.regular,
    fontSize: 14,
    lineHeight: 20,
    color: colors.mauve,
  },
} as const;
