"use client";

import { useEffect, useState } from "react";

const KEY = "auraglow_cookie_consent_v1";

export default function CookieBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      const v = localStorage.getItem(KEY);
      if (!v) setOpen(true);
    } catch {
      // If storage is blocked, don't nag.
      setOpen(false);
    }
  }, []);

  const accept = () => {
    try {
      localStorage.setItem(KEY, "accepted");
    } catch {
      // ignore
    }
    setOpen(false);
  };

  const reject = () => {
    try {
      localStorage.setItem(KEY, "rejected");
    } catch {
      // ignore
    }
    setOpen(false);
  };

  if (!open) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 z-[600] mx-auto max-w-3xl rounded-2xl border border-black/10 bg-white/90 p-4 shadow-lg backdrop-blur dark:border-white/10 dark:bg-neutral-900/90">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="text-sm">
          <div className="font-medium">Cookies</div>
          <div className="mt-1 text-neutral-600 dark:text-neutral-300">
            We use cookies to improve your experience and for basic analytics.
            You can accept or reject optional cookies.
          </div>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={reject}
            className="rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-medium text-neutral-800 hover:bg-black/[0.03] dark:border-white/10 dark:bg-neutral-950 dark:text-white dark:hover:bg-white/[0.06]"
          >
            Reject
          </button>
          <button
            type="button"
            onClick={accept}
            className="rounded-full bg-[#FF6B6B] px-4 py-2 text-sm font-semibold text-white shadow-sm hover:brightness-95"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
