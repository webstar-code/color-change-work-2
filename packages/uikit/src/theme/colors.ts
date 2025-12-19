import { Colors } from "./types";

export const baseColors = {
  failure: "#ED4B9E",
  primary: "#00E676", // Vibrant green (DEFAULT)
  primaryBright: "#00FF88", // Bright green (light)
  primaryDark: "#00C853", // Medium green (dark)
  secondary: "#000",
  success: "#00E676", // Use primary green for success
  warning: "#FFB237",
};

export const additionalColors = {
  binance: "#00E676", // Use primary green
  overlay: "#0a0e1a", // Use dark background
  gold: "#FFC700",
  silver: "#B2B2B2",
  bronze: "#E7974D",
};

export const lightColors: Colors = {
  ...baseColors,
  ...additionalColors,
  background: "#FFFFFF",
  backgroundDisabled: "#F5F5F5",
  backgroundAlt: "#FAFAFA",
  backgroundAlt2: "rgba(255, 255, 255, 0.7)",
  cardBorder: "#E0E0E0",
  contrast: "#0a0e1a", // Dark text on light bg
  dropdown: "#FFFFFF",
  dropdownDeep: "#F5F5F5",
  invertedContrast: "#0a0e1a",
  input: "#F5F5F5",
  inputSecondary: "#EEEEEE",
  tertiary: "#F0F0F0",
  text: "#0a0e1a", // Dark text
  textDisabled: "#BDC2C4",
  textSubtle: "#00C853", // Medium green for subtle text
  disabled: "#E9EAEB",
  gradients: {
    bubblegum: "linear-gradient(139.73deg, #E8F8F5 0%, #D4F1E8 50%, #FFFFFF 100%)", // Light green gradient
    inverseBubblegum: "linear-gradient(139.73deg, #FFFFFF 0%, #D4F1E8 50%, #E8F8F5 100%)",
    cardHeader: "linear-gradient(111.68deg, #E8F8F5 0%, #D4F1E8 50%, #FFFFFF 100%)", // Light green gradient
    blue: "linear-gradient(180deg, #E0F7F7 0%, #B2E5E5 50%, #80D4D4 100%)", // Light teal gradient
    violet: "linear-gradient(180deg, #D4F1E8 0%, #B2E5E5 50%, #80D4D4 100%)", // Light green to teal
    violetAlt: "linear-gradient(180deg, #C8E6D9 0%, #A0D4C4 50%, #80C4B0 100%)", // Light green to light teal
    gold: "linear-gradient(180deg, #FFD800 0%, #FDAB32 100%)",
  },
  white: "#fff",
  dark: "#000",
  menucolor: "#FFFFFF"
};

export const darkColors: Colors = {
  ...baseColors,
  ...additionalColors,
  secondary: "#FFF",
  background: "#0a0e1a", // Darker background (DEFAULT)
  backgroundDisabled: "#1a1f2e", // Dark blue-gray background (light)
  backgroundAlt: "#1a1f2e", // Dark blue-gray background (light)
  backgroundAlt2: "#0f1419", // Darkest background (dark)
  cardBorder: "#1a1f2e",
  contrast: "#FFFFFF",
  dropdown: "#1a1f2e",
  dropdownDeep: "#0f1419",
  invertedContrast: "#0f1419",
  input: "#0a0e1a",
  inputSecondary: "#1a1f2e",
  primaryDark: "#00C853", // Medium green (dark)
  tertiary: "#0f1419",
  text: "#FFF",
  textDisabled: "#6c7284",
  textSubtle: "#00E676", // Use primary green for subtle text
  disabled: "#1a1f2e",
  gradients: {
    bubblegum: "linear-gradient(139.73deg, #00FF88 0%, #00E676 50%, #0a0e1a 100%)", // Bright green to dark bg
    inverseBubblegum: "linear-gradient(139.73deg, #0a0e1a 0%, #00E676 50%, #00FF88 100%)",
    cardHeader: "linear-gradient(166.77deg, #00FF88 0%, #00E676 50%, #0a0e1a 98%)", // Green gradient
    blue: "linear-gradient(180deg, #00A896 0%, #008080 50%, #006B6B 100%)", // Teal gradient
    violet: "linear-gradient(180deg, #00E676 0%, #00A896 50%, #008080 100%)", // Green to teal
    violetAlt: "linear-gradient(180deg, #00C853 0%, #00A896 50%, #006B6B 100%)", // Dark green to dark teal
    gold: "linear-gradient(180deg, #FFD800 0%, #FDAB32 100%)",
  },
  white: "#fff",
  dark: "#000",
  menucolor: "#0a0e1a" // Darker background
};
