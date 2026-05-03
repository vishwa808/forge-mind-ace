import { Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { InteractionFX } from "./InteractionFX";
import { FXSettingsProvider } from "./fx/FXSettingsContext";
import { ThemeProvider } from "./theme/ThemeContext";

import { useScrollReveal } from "@/hooks/use-reveal";

const LayoutInner = () => {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  useScrollReveal();

  return (
    <div className="flex min-h-screen flex-col">
      <InteractionFX />
      
      <SiteHeader />
      <main className="flex-1">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  );
};

export const Layout = () => (
  <ThemeProvider>
    <FXSettingsProvider>
      <LayoutInner />
    </FXSettingsProvider>
  </ThemeProvider>
);
