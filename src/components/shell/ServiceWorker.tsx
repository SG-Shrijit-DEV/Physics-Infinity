"use client";

import { useEffect, useState } from "react";
import { WifiOff } from "lucide-react";

/**
 * Registers the runtime-cache service worker (production only) and shows a quiet
 * banner when the browser goes offline, so a failing request is never mistaken
 * for a broken page.
 */
export function ServiceWorker() {
  const [offline, setOffline] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Initial read deferred a tick so the first render stays identical on server and client.
    const t0 = window.setTimeout(() => setOffline(!navigator.onLine), 0);
    const on = () => setOffline(false);
    const off = () => setOffline(true);
    window.addEventListener("online", on);
    window.addEventListener("offline", off);

    if ("serviceWorker" in navigator && process.env.NODE_ENV === "production") {
      const id = window.setTimeout(() => {
        navigator.serviceWorker.register("/sw.js").catch(() => {});
      }, 1200);
      return () => {
        window.clearTimeout(t0);
        window.clearTimeout(id);
        window.removeEventListener("online", on);
        window.removeEventListener("offline", off);
      };
    }

    return () => {
      window.clearTimeout(t0);
      window.removeEventListener("online", on);
      window.removeEventListener("offline", off);
    };
  }, []);

  if (!offline) return null;

  return (
    <div className="no-print fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full border border-photon-400/30 bg-ink-900/95 px-4 py-2 text-[11.5px] text-photon-200 shadow-lg backdrop-blur">
      <WifiOff className="h-3 w-3" />
      Offline — pages you have opened still work, and progress is saved locally.
    </div>
  );
}
