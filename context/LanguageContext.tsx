"use client";

import { createContext, useContext, useEffect, useState, ReactNode, useCallback } from "react";

export type Lang = "uz" | "en" | "ru";

const translations: Record<string, Record<Lang, string>> = {
  "nav.home":        { uz: "Bosh sahifa",     en: "Home",          ru: "Главная" },
  "nav.furniture":   { uz: "Mebel",           en: "Furniture",     ru: "Мебель" },
  "nav.accessories": { uz: "Aksessuarlar",    en: "Accessories",   ru: "Аксессуары" },
  "nav.magazine":    { uz: "Online Magazine",  en: "Online Magazine", ru: "Онлайн Журнал" },
  "nav.about":       { uz: "Biz haqimizda",   en: "About Us",      ru: "О нас" },
  "hero.title":      { uz: "Premium Mebel",   en: "Premium Furniture", ru: "Премиум Мебель" },
  "hero.subtitle":   { uz: "Uyingiz uchun eng yaxshi tanlov", en: "The best choice for your home", ru: "Лучший выбор для вашего дома" },
  "showroom.title":  { uz: "Showroom",        en: "Showroom",      ru: "Шоурум" },
  "showroom.more":   { uz: "Ko'proq ko'rsatish", en: "Show More",  ru: "Показать ещё" },
  "showroom.less":   { uz: "Kamroq ko'rsatish", en: "Show Less",   ru: "Показать меньше" },
  "about.title":     { uz: "Biz haqimizda",   en: "About Us",      ru: "О нас" },
  "collections.title": { uz: "Kolleksiyalar",  en: "Collections",   ru: "Коллекции" },
  "whyus.title":     { uz: "Nega aynan biz?",  en: "Why Choose Us?", ru: "Почему мы?" },
  "footer.rights":   { uz: "Barcha huquqlar himoyalangan", en: "All rights reserved", ru: "Все права защищены" },
};

interface LangCtx {
  lang: Lang;
  setLang: (l: Lang) => void;
  cycle: () => void;
  t: (key: string) => string;
  langLabel: string;
}

const LangContext = createContext<LangCtx>({
  lang: "uz",
  setLang: () => {},
  cycle: () => {},
  t: (k) => k,
  langLabel: "🇺🇿 UZ",
});

const labels: Record<Lang, string> = { uz: "🇺🇿 UZ", en: "🇬🇧 EN", ru: "🇷🇺 RU" };

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("uz");

  useEffect(() => {
    const stored = localStorage.getItem("sofmebel-lang") as Lang | null;
    if (stored === "uz" || stored === "en" || stored === "ru") setLangState(stored);
  }, []);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    localStorage.setItem("sofmebel-lang", l);
  }, []);

  const cycle = useCallback(() => {
    const order: Lang[] = ["uz", "en", "ru"];
    setLangState((prev) => {
      const next = order[(order.indexOf(prev) + 1) % order.length];
      localStorage.setItem("sofmebel-lang", next);
      return next;
    });
  }, []);

  const t = useCallback(
    (key: string): string => {
      const entry = translations[key];
      if (!entry) return key;
      return entry[lang] ?? entry["uz"] ?? key;
    },
    [lang]
  );

  return (
    <LangContext.Provider value={{ lang, setLang, cycle, t, langLabel: labels[lang] }}>
      {children}
    </LangContext.Provider>
  );
}

export const useLanguage = () => useContext(LangContext);
