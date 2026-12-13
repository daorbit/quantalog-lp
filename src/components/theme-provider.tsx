"use client";

import { useSyncExternalStore } from "react";
import { ThemeProvider as NextThemeProvider } from "next-themes";
import { readEmbedTheme } from "@/lib/embed";

const noopSubscribe = () => () => {};

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const embedTheme = useSyncExternalStore(noopSubscribe, readEmbedTheme, () => undefined);

  return (
    <NextThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
      forcedTheme={embedTheme}
    >
      {children}
    </NextThemeProvider>
  );
}
