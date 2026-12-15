import { MantineThemeOverride } from "@mantine/core";

export const theme: MantineThemeOverride = {
  colorScheme: "dark",
  fontFamily: "var(--font-sans, 'Inter', 'Segoe UI', system-ui, -apple-system, Roboto, sans-serif)",
  fontFamilyMonospace: "var(--font-mono, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace)",
  shadows: {
    sm: "0 16px 38px rgba(0, 0, 0, 0.45)",
    md: "0 28px 70px rgba(0, 0, 0, 0.54)",
  },
  defaultRadius: "md",
  components: {
    Button: {
      styles: {
        root: {
          border: "1px solid var(--border)",
          borderRadius: "var(--radius-sm)",
          fontWeight: 600,
          transition: "transform 0.16s ease, filter 0.16s ease, background-color 0.16s ease, border-color 0.16s ease",
        },
      },
    },
  },
};
