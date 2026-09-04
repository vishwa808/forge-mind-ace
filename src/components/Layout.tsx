"use client";

import { Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { InteractionFX } from "./InteractionFX";
import { FXSettingsProvider } from "./fx/FXSettingsContext";
import { ParallaxBackdrop } from "./fx/ParallaxBackdrop";
import { WhatsAppFab } from "./WhatsAppFab";
import { CookieConsent } from "./CookieConsent";
import { PageTransition } from "./PageTransition";

const LayoutInner = () => {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);

  return (
    <div className="relative flex min-h-screen flex-col">
      <ParallaxBackdrop />
      <InteractionFX />
      <SiteHeader />
      <main className="flex-1">
        <PageTransition>
          <Outlet />
        </PageTransition>
      </main>
      <SiteFooter />
      <WhatsAppFab />
      <CookieConsent />
    </div>
  );
};

export const Layout = () => (
  <FXSettingsProvider>
    <LayoutInner />
  </FXSettingsProvider>
);