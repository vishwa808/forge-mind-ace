import { Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { WhatsAppFab } from "./WhatsAppFab";
import { CookieConsent } from "./CookieConsent";
import { PageTransition } from "./PageTransition";
import { InteractionFX } from "./fx/InteractionFX";
import { FXControlPanel } from "./fx/FXControlPanel";

const LayoutInner = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="relative flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <PageTransition>
          <Outlet />
        </PageTransition>
      </main>
      <SiteFooter />
      <WhatsAppFab />
      <FXControlPanel />
      <InteractionFX />
      <CookieConsent />
    </div>
  );
};

export const Layout = () => <LayoutInner />;
