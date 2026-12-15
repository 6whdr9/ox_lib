export const WHDR_THEMES = [
  "dark",
  "glass",
  "midnight",
  "slate",
  "light",
  "nord",
  "ocean",
  "emerald",
  "crimson",
  "cyber",
] as const;

export type WhdrThemeName = (typeof WHDR_THEMES)[number];

export const WHDR_ACCENTS = [
  { name: "Blue", hex: "#3b82f6" },
  { name: "Emerald", hex: "#10b981" },
  { name: "Gold", hex: "#f59e0b" },
  { name: "Crimson", hex: "#ef4444" },
  { name: "Purple", hex: "#8b5cf6" },
] as const;

export interface WhdrThemePayload {
  theme?: string;
  accent?: string;
}

const STORAGE_THEME_KEY = "whdr_ui_theme";
const STORAGE_ACCENT_KEY = "whdr_ui_accent";

function isValidTheme(value?: string): value is WhdrThemeName {
  return Boolean(value && (WHDR_THEMES as readonly string[]).includes(value));
}

function normalizeHex(hex?: string): string | null {
  if (!hex || typeof hex !== "string") return null;
  const trimmed = hex.trim();
  if (/^#[0-9a-fA-F]{6}$/.test(trimmed)) return trimmed.toLowerCase();
  if (/^#[0-9a-fA-F]{3}$/.test(trimmed)) {
    const r = trimmed[1];
    const g = trimmed[2];
    const b = trimmed[3];
    return `#${r}${r}${g}${g}${b}${b}`.toLowerCase();
  }
  return null;
}

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace("#", "");
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function applyWhdrTheme(payload?: WhdrThemePayload): { theme: WhdrThemeName; accent: string } {
  const root = document.documentElement;

  const savedTheme = (() => {
    try {
      return localStorage.getItem(STORAGE_THEME_KEY) || undefined;
    } catch {
      return undefined;
    }
  })();

  const savedAccent = (() => {
    try {
      return localStorage.getItem(STORAGE_ACCENT_KEY) || undefined;
    } catch {
      return undefined;
    }
  })();

  const theme: WhdrThemeName = isValidTheme(payload?.theme)
    ? payload!.theme!
    : isValidTheme(savedTheme)
      ? savedTheme
      : "dark";

  const accent = normalizeHex(payload?.accent) || normalizeHex(savedAccent) || "#3b82f6";

  root.setAttribute("data-theme", theme);
  root.style.setProperty("--primary", accent);
  root.style.setProperty("--primary-soft", hexToRgba(accent, 0.16));

  try {
    localStorage.setItem(STORAGE_THEME_KEY, theme);
    localStorage.setItem(STORAGE_ACCENT_KEY, accent);
  } catch {
    // ignore storage errors in restricted CEF contexts
  }

  return { theme, accent };
}

export function loadInitialWhdrTheme(): { theme: WhdrThemeName; accent: string } {
  return applyWhdrTheme();
}
