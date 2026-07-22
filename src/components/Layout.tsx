import { Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { InteractionFX } from "./InteractionFX";
import { FXSettingsProvider } from "./fx/FXSettingsContext";
import { ThemeProvider } from "./theme/ThemeContext";
import { ParallaxBackdrop } from "./fx/ParallaxBackdrop";
import { WhatsAppFab } from "./WhatsAppFab";

const LayoutInner = () => {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);

  return (
    <div className="relative flex min-h-screen flex-col">
      <ParallaxBackdrop />
      <InteractionFX />
      <SiteHeader />
      <main className="flex-1">
        <Outlet />
      </main>
      <SiteFooter />
      <WhatsAppFab />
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
