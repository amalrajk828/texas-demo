"use client";

import React, { createContext, useContext } from "react";

export type HeroDemoTheme =
  | "before"
  | "dark"
  | "light"
  | "crimson"
  | "cascade"
  | "portal"
  | "carousel"
  | "marquee";

const HeroThemeContext = createContext<HeroDemoTheme>("dark");

export function HeroThemeProvider({
  theme,
  children,
}: {
  theme: HeroDemoTheme;
  children: React.ReactNode;
}) {
  return <HeroThemeContext.Provider value={theme}>{children}</HeroThemeContext.Provider>;
}

export function useHeroDemoTheme(): HeroDemoTheme {
  return useContext(HeroThemeContext);
}
