"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ComponentProps } from "react";

/**
 * Wraps next-themes. Theming runs through the `data-theme` attribute on
 * <html>, which switches the token sets in globals.css. Dark is the default;
 * a visitor's choice is remembered in localStorage.
 */
export default function ThemeProvider({
  children,
  ...props
}: ComponentProps<typeof NextThemesProvider>) {
  return (
    <NextThemesProvider
      attribute="data-theme"
      defaultTheme="dark"
      themes={["dark", "light"]}
      enableSystem={false}
      {...props}
    >
      {children}
    </NextThemesProvider>
  );
}
