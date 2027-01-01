import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react";

const fontStack =
  '-apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"';

const config = defineConfig({
  globalCss: {
    html: {
      colorPalette: "gray",
    },
    body: {
      lineHeight: "base",
    },
  },
  theme: {
    tokens: {
      fonts: {
        heading: { value: fontStack },
        body: { value: fontStack },
      },
      lineHeights: {
        base: { value: "1.5" },
      },
      colors: {
        brand: {
          900: { value: "#1a365d" },
          800: { value: "#153e75" },
          700: { value: "#215291" },
          600: { value: "#2261b0" },
          500: { value: "#2266bb" },
          400: { value: "#2e77d2" },
          300: { value: "#3a85e2" },
          200: { value: "#5193e5" },
          100: { value: "#70a6ea" },
        },
        gray: {
          50: { value: "#F7FAFC" },
          100: { value: "#EDF2F7" },
          200: { value: "#E2E8F0" },
          300: { value: "#CBD5E0" },
          400: { value: "#A0AEC0" },
          500: { value: "#718096" },
          600: { value: "#4A5568" },
          700: { value: "#2D3748" },
          800: { value: "#1A202C" },
          900: { value: "#171923" },
        },
      },
    },
    semanticTokens: {
      colors: {
        bg: {
          DEFAULT: {
            value: { _light: "{colors.white}", _dark: "{colors.gray.800}" },
          },
        },
        fg: {
          DEFAULT: {
            value: {
              _light: "{colors.gray.800}",
              _dark: "{colors.whiteAlpha.900}",
            },
          },
        },
      },
    },
    recipes: {
      button: {
        base: {
          borderRadius: "3px",
          borderWidth: "0",
          fontWeight: "semibold",
        },
        variants: {
          size: {
            md: {
              textStyle: "md",
              lineHeight: "1.2",
            },
          },
          variant: {
            // Neutral button
            subtle: {
              bg: { _light: "gray.100", _dark: "whiteAlpha.200" },
              color: "inherit",
              _hover: { bg: { _light: "gray.200", _dark: "whiteAlpha.300" } },
            },
            // Brand call to action
            solid: {
              bg: { _light: "brand.500", _dark: "brand.200" },
              color: { _light: "white", _dark: "gray.800" },
              _hover: { bg: { _light: "brand.600", _dark: "brand.300" } },
            },
          },
        },
      },
    },
  },
});

export const system = createSystem(defaultConfig, config);
