import { useEffect, useState } from "react";
import { IconExternal, IconHeart, IconLock, IconShield, IconX } from "./ui";

export const PAYCHANGU_URL = "https://give.paychangu.com/dc-yglypw";

/**
 * Real donation — the PayChangu payment page embedded full-screen so users
 * see every detail of the payment page. If the browser blocks the embed,
 * the "Open in New Tab" button (top bar) keeps the donation one click away.
 */
export function DonateModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [showFallbackHint, setShowFallbackHint] = useState(false);

  useEffect(() => {
    if (!open) return;
    setShowFallbackHint(false);
    const t = window.setTimeout(() => setShowFallbackHint(true), 4000);
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", esc);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("keydown", esc);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="no-print fixed inset-0 z-[95] flex flex-col bg-white dark:bg-[#0f172a]"
      role="dialog"
      aria-modal="true"
    >
      {/* Slim top bar */}
      <div className="flex shrink-0 items-center justify-between gap-3 bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 px-4 py-3 text-white">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/20 text-lg">
            <IconHeart />
          </span>
          <div className="min-w-0">
            <h2 className="truncate text-base font-extrabold leading-tight sm:text-lg">Donate — Support the Creator</h2>
            <p className="flex items-center gap-1 text-[11px] text-white/85">
              <IconLock style={{ fontSize: 11 }} /> Powered by PayChangu · secure real payments
            </p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <a
            href={PAYCHANGU_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-sm !bg-white/20 !text-white hover:!bg-white/30"
          >
            Open in New Tab <IconExternal />
          </a>
          <button
            className="rounded-lg p-1.5 text-white/80 transition hover:bg-white/20 hover:text-white"
            onClick={onClose}
            title="Close (Esc)"
          >
            <IconX />
          </button>
        </div>
      </div>

      {/* Payment page — takes the full remaining screen so every detail is visible */}
      <div className="relative min-h-0 flex-1 bg-slate-100 dark:bg-slate-900">
        <iframe
          src={PAYCHANGU_URL}
          title="Donate via PayChangu"
          className="absolute inset-0 h-full w-full border-0"
          allow="payment; accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="origin"
        />
      </div>

      {/* Slim footer */}
      <div className="flex shrink-0 flex-wrap items-center justify-center gap-x-4 gap-y-1.5 border-t border-slate-200 bg-white px-4 py-2.5 text-[11px] text-slate-400 dark:border-slate-700 dark:bg-[#0f172a] dark:text-slate-500">
        <p className={showFallbackHint ? "font-semibold text-amber-600 dark:text-amber-400" : ""}>
          {showFallbackHint
            ? "Payment page still loading or blank? Your browser may be blocking embedded payments — use “Open in New Tab” above."
            : "Real donation link: give.paychangu.com/dc-yglypw · your donation goes straight to the creator."}
        </p>
        <button
          className="font-semibold text-slate-500 transition hover:text-slate-700 dark:hover:text-slate-300"
          onClick={onClose}
        >
          Maybe later — keep my CV free
        </button>
        <span className="flex items-center gap-1">
          <IconShield style={{ fontSize: 12 }} /> 100% optional
        </span>
      </div>
    </div>
  );
}
