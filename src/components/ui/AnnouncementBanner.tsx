"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, X } from "lucide-react";

export default function AnnouncementBanner() {
  const [dismissed, setDismissed] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [restaurantOpen, setRestaurantOpen] = useState(false);
  const bannerRef = useRef<HTMLDivElement>(null);
  const visible = !dismissed;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduceMotion(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  // Reserve body padding so the fixed strip doesn't cover content.
  useEffect(() => {
    const el = bannerRef.current;
    if (!visible || !el) return;
    const apply = () => {
      document.body.style.paddingTop = `${el.offsetHeight}px`;
    };
    apply();
    const observer = new ResizeObserver(apply);
    observer.observe(el);
    return () => {
      observer.disconnect();
      document.body.style.paddingTop = "";
    };
  }, [visible]);

  // Escape closes the modal; lock scroll while it is open.
  useEffect(() => {
    if (!restaurantOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setRestaurantOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [restaurantOpen]);

  if (!visible) return null;

  return (
    <>
      <div
        ref={bannerRef}
        className="fixed top-[73px] left-0 right-0 z-[45] border-b bg-[#E8192C] border-black/15"
        style={{ boxShadow: "0 4px 24px rgba(232,25,44,0.45)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-2.5 flex items-center gap-3">
          <div className="flex-1 min-w-0 min-h-[1.75rem] flex items-center gap-3">
            <div className="relative shrink-0 flex items-center justify-center w-5 h-5">
              {!reduceMotion && (
                <motion.div
                  className="absolute w-5 h-5 rounded-full bg-white/30"
                  animate={{ scale: [1, 1.8, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
                />
              )}
              <div
                className="w-2.5 h-2.5 rounded-full bg-white"
                style={{ boxShadow: "0 0 8px rgba(255,255,255,0.8)" }}
              />
            </div>
            <button
              type="button"
              onClick={() => setRestaurantOpen(true)}
              className="flex-1 min-w-0 text-left text-xs sm:text-sm text-white font-medium truncate cursor-pointer"
            >
              We&apos;re opening a restaurant!
              <span className="hidden sm:inline font-normal text-white/75">
                {" "}
                — Tap to read an update from us.
              </span>
            </button>
            <button
              type="button"
              onClick={() => setRestaurantOpen(true)}
              className="shrink-0 text-xs font-bold text-[#E8192C] bg-white hover:bg-white/90 px-3 py-1 rounded-full transition-colors cursor-pointer"
            >
              Read more
            </button>
          </div>

          <button
            type="button"
            onClick={() => setDismissed(true)}
            className="shrink-0 p-1 text-white/50 hover:text-white transition-colors cursor-pointer"
            aria-label="Dismiss"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {restaurantOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-[60] bg-black/75"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setRestaurantOpen(false)}
            />
            <motion.div
              className="fixed inset-0 z-[61] flex items-center justify-center p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="relative w-full max-w-lg bg-[#001435] border border-white/10 overflow-hidden"
                initial={{ scale: 0.94, y: 24 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.94, y: 24 }}
                transition={{ type: "spring", damping: 28, stiffness: 300 }}
                onClick={(e) => e.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-label="Restaurant coming soon"
                style={{ boxShadow: "0 0 80px rgba(0,0,0,0.7), 0 0 40px rgba(232,25,44,0.08)" }}
              >
                <div className="h-1 bg-[#E8192C]" style={{ boxShadow: "0 0 16px rgba(232,25,44,0.7)" }} />
                <div
                  className="absolute left-0 top-6 bottom-6 w-1 bg-[#C8952C]"
                  style={{ boxShadow: "0 0 12px rgba(200,149,44,0.5)" }}
                />
                <div className="px-8 py-7 pl-10">
                  <button
                    type="button"
                    onClick={() => setRestaurantOpen(false)}
                    className="absolute top-4 right-4 p-2 text-white/30 hover:text-white/70 transition-colors cursor-pointer"
                    aria-label="Close"
                  >
                    <X className="w-5 h-5" />
                  </button>
                  <h2
                    className="text-white text-2xl font-bold leading-tight mb-1"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    We&apos;re Opening!
                  </h2>
                  <p className="text-[#C8952C] text-xs font-bold tracking-widest uppercase mb-5">
                    Rican Rice — Madison, WI
                  </p>
                  <div className="border-t border-white/10 mb-5" />
                  <p className="text-white/65 text-sm leading-relaxed mb-6">
                    Stay tuned for updates on our opening! We are currently waiting on final city
                    approval to continue construction and open our doors to you soon. Thank you for
                    your patience! In the meantime, follow our Facebook page to stay updated on our
                    food pop-ups and other events we are involved in, where you can come and enjoy
                    our food around Madison.
                  </p>
                  <a
                    href="https://www.facebook.com/profile.php?id=61567520785285"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2.5 w-full bg-[#1877F2] hover:bg-[#1464d8] text-white font-bold text-sm py-3.5 transition-colors duration-200"
                    style={{ boxShadow: "0 4px 20px rgba(24,119,242,0.25)" }}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                      <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.791-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.97h-1.513c-1.491 0-1.956.93-1.956 1.886v2.268h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z" />
                    </svg>
                    Follow us on Facebook
                    <ExternalLink className="w-3.5 h-3.5 opacity-60" />
                  </a>
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
