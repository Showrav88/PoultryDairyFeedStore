"use client";

import { useEffect } from "react";

/** After deploy, old HTML may reference missing JS chunks — reload once automatically. */
export function DeployRecovery() {
  useEffect(() => {
    const key = "feed-store-chunk-reload";

    const maybeReload = () => {
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, "1");
      window.location.reload();
    };

    const onError = (event: ErrorEvent) => {
      const msg = event.message || "";
      if (
        msg.includes("ChunkLoadError") ||
        msg.includes("Loading chunk") ||
        msg.includes("Failed to fetch dynamically imported module")
      ) {
        maybeReload();
      }
    };

    const onReject = (event: PromiseRejectionEvent) => {
      const reason = String(event.reason?.message ?? event.reason ?? "");
      if (
        reason.includes("ChunkLoadError") ||
        reason.includes("Loading chunk") ||
        reason.includes("Failed to fetch dynamically imported module")
      ) {
        maybeReload();
      }
    };

    window.addEventListener("error", onError);
    window.addEventListener("unhandledrejection", onReject);

    if ((document.title || "").includes("Updating")) {
      fetch("/api/health?_=" + Date.now(), { cache: "no-store" })
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => {
          if (data?.status === "ok" && data.appReady !== false) {
            window.location.replace("/?_=" + Date.now());
          }
        })
        .catch(() => {});
    }

    return () => {
      window.removeEventListener("error", onError);
      window.removeEventListener("unhandledrejection", onReject);
    };
  }, []);

  return null;
}