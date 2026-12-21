"use client";

import { useEffect, useState } from "react";
import { Gift, X } from "lucide-react";

const BOOKING_CHANNEL = "b5f48f0c-7b7c-486c-830a-f76ae50e1d7b";
const GIFT_CARD_ID = "5703";

export default function GiftCardFloat() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      {/* Bokun loader script comes from <Bokun /> on the page (BokunWidgetsLoader.js) */}

      {/* Floating button — same size as the WhatsApp one, stacked above it */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Gift an experience"
        className="group fixed bottom-24 right-6 z-25 flex items-center justify-center rounded-full border border-gray-200 bg-white p-4 text-primary shadow-lg transition-all duration-300 hover:scale-105 hover:bg-gray-50"
      >
        <Gift size={32} strokeWidth={1.75} />
        <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-full bg-gray-900 px-3 py-1.5 text-sm font-medium text-white opacity-0 shadow-md transition-all duration-200 translate-x-2 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100">
          Gift an experience 🎁
        </span>
      </button>

      {/* Modal — kept mounted so the Bokun loader initialises the widget on page load */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Gift card"
        aria-hidden={!open}
        className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-opacity duration-200 ${
          open ? "visible opacity-100" : "invisible pointer-events-none opacity-0"
        }`}
      >
        <div
          className="absolute inset-0 bg-black/60"
          onClick={() => setOpen(false)}
        />
        <div className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
          <div className="flex items-center justify-between border-b px-5 py-4">
            <h2 className="text-lg font-semibold text-gray-900">
              Gift an unforgettable experience
            </h2>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="rounded-full p-1.5 text-gray-500 transition hover:bg-gray-100 hover:text-gray-900"
            >
              <X size={22} />
            </button>
          </div>
          <div className="overflow-y-auto p-4">
            <div
              className="bokunWidget"
              data-src={`https://widgets.bokun.io/online-sales/${BOOKING_CHANNEL}/gift-card/${GIFT_CARD_ID}`}
            />
            <noscript>Please enable javascript in your browser to book</noscript>
          </div>
        </div>
      </div>
    </>
  );
}
