"use client";
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { T, Lang } from "@/lib/data";
type Ctx = { lang: Lang; theme: string; setLang: (l: Lang) => void; setTheme: (t: string) => void };
const C = createContext<Ctx>({ lang: "en", theme: "obsidian", setLang: () => {}, setTheme: () => {} });
export const useApp = () => useContext(C);
const applyLang = (l: Lang) => { const d = document.documentElement; d.lang = l; d.dir = l === "ar" ? "rtl" : "ltr"; };
export function Providers({ children }: { children: React.ReactNode }) {
  const [lang, _l] = useState<Lang>("en");
  const [theme, _t] = useState("obsidian");
  useEffect(() => {
    try {
      const q = new URLSearchParams(location.search).get("lang") || localStorage.getItem("lang") || "en";
      if (q in T) { _l(q as Lang); applyLang(q as Lang); }
      const t = localStorage.getItem("theme"); if (t) _t(t);
    } catch {}
  }, []);
  const setLang = useCallback((l: Lang) => { _l(l); applyLang(l); try { localStorage.setItem("lang", l); history.replaceState(null, "", `?lang=${l}`); } catch {} }, []);
  const setTheme = useCallback((t: string) => { _t(t); document.documentElement.dataset.theme = t; try { localStorage.setItem("theme", t); } catch {} }, []);
  return <C.Provider value={{ lang, theme, setLang, setTheme }}><MotionConfig reducedMotion="user">{children}</MotionConfig></C.Provider>;
}
