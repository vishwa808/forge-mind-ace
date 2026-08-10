import { useEffect } from 'react';

export const HttpsRedirect = () => {
  useEffect(() => {
    // Redirect to HTTPS if not already on HTTPS
    if (window.location.protocol !== 'https:' && window.location.hostname !== 'localhost') {
      window.location.href = window.location.href.replace('http://', 'https://');
    }
  }, []);

  return null;
};