import { useEffect } from "react";

/**
 * Safely redirect to HTTPS if not already on HTTPS.
 * Only runs on client-side and only for non-localhost domains.
 * Uses window.location.replace to avoid adding to history.
 */
export const HttpsRedirect = () => {
  useEffect(() => {
    // Only redirect on client-side for production domains
    const localHosts = ["localhost", "127.0.0.1", "[::1]"];
    if (
      typeof window !== "undefined" &&
      window.location.protocol !== "https:" &&
      !localHosts.includes(window.location.hostname)
    ) {
      // Use replace to avoid adding the HTTP version to history
      window.location.replace(
        window.location.href.replace(/^http:/, "https:")
      );
    }
  }, []);

  return null;
};