import type { Config } from "tailwindcss";
const c = (v: string) => `rgb(var(--${v}) / <alpha-value>)`;
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: { colors: { bg: c("bg"), surface: c("surface"), line: c("line"), ink: c("ink"), muted: c("muted"), accent: c("accent") },
    fontFamily: { sans: ["var(--font-sans)", "var(--font-ar)", "sans-serif"], mono: ["var(--font-mono)", "monospace"] } } },
  plugins: [],
};
export default config;
