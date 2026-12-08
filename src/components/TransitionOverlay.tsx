"use client";

import React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Alex_Brush } from "next/font/google";

const alexBrush = Alex_Brush({ subsets: ["latin"], weight: "400" });

// Timeline (ms): panel slides in, logo is written, page jumps behind the panel, panel leaves.
const SCROLL_AT = 380;
const DISMISS_AT = 1450;
const REDUCED_DISMISS_AT = 450;

const ease = [0.65, 0, 0.35, 1] as const;

function HandwrittenLogo() {
  return (
    <svg
      viewBox="0 0 640 200"
      className="w-[min(78vw,560px)] h-auto overflow-visible"
      role="img"
      aria-label="JerrifiedDev"
    >
      <defs>
        {/* Pen reveal: uncovers the word left to right like a hand writing it */}
        <clipPath id="logo-pen-reveal">
          <motion.rect
            x="0"
            y="0"
            height="200"
            initial={{ width: 0 }}
            animate={{ width: 640 }}
            transition={{ duration: 0.85, delay: 0.2, ease }}
          />
        </clipPath>
        <linearGradient id="logo-ink" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="#ffc494" />
          <stop offset="55%" stopColor="#d4a574" />
          <stop offset="100%" stopColor="#ff7e5f" />
        </linearGradient>
      </defs>

      <g clipPath="url(#logo-pen-reveal)">
        <motion.text
          x="320"
          y="118"
          textAnchor="middle"
          className={alexBrush.className}
          fontSize="112"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="900"
          initial={{ strokeDashoffset: 900, fillOpacity: 0 }}
          animate={{ strokeDashoffset: 0, fillOpacity: 1 }}
          transition={{
            strokeDashoffset: { duration: 1.1, delay: 0.2, ease },
            fillOpacity: { duration: 0.45, delay: 0.75, ease: "easeOut" },
          }}
        >
          <tspan fill="#e5e7eb" stroke="#e5e7eb">Jerrified</tspan>
          <tspan fill="url(#logo-ink)" stroke="#d4a574">Dev</tspan>
        </motion.text>
      </g>

      {/* Flourish underline drawn after the word */}
      <motion.path
        d="M100 154 C 230 136, 410 132, 520 146 S 600 164, 556 170"
        fill="none"
        stroke="url(#logo-ink)"
        strokeWidth="3"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.45, delay: 0.85, ease }}
      />

      {/* Ink dot at the end of the stroke */}
      <motion.circle
        cx="556"
        cy="170"
        r="3.5"
        fill="#ff7e5f"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: [0, 1.6, 1], opacity: 1 }}
        transition={{ duration: 0.3, delay: 1.25 }}
      />
    </svg>
  );
}

export default function TransitionOverlay() {
  const [activeTarget, setActiveTarget] = React.useState<string | null>(null);
  const reduceMotion = useReducedMotion();

  React.useEffect(() => {
    const handler = (e: Event) => {
      const ce = e as CustomEvent<string>;
      setActiveTarget(ce.detail || null);
    };
    window.addEventListener("nav-transition", handler as EventListener);
    return () => window.removeEventListener("nav-transition", handler as EventListener);
  }, []);

  React.useEffect(() => {
    if (!activeTarget) return;
    // The panel fully covers the page by now, so jump instantly instead of smooth scrolling.
    const scrollTimer = setTimeout(() => {
      const section = document.getElementById(activeTarget);
      if (section) {
        section.scrollIntoView({ behavior: "instant" as ScrollBehavior });
      } else {
        // Not on the home page (e.g. the 404 page): go home and land on that section.
        window.location.href = `/#${activeTarget}`;
      }
    }, reduceMotion ? 120 : SCROLL_AT);
    const dismissTimer = setTimeout(
      () => setActiveTarget(null),
      reduceMotion ? REDUCED_DISMISS_AT : DISMISS_AT
    );
    return () => {
      clearTimeout(scrollTimer);
      clearTimeout(dismissTimer);
    };
  }, [activeTarget, reduceMotion]);

  return (
    <AnimatePresence>
      {activeTarget && (
        <motion.div
          key={activeTarget}
          className="fixed inset-0 z-40 pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
        >
          <motion.div
            className="absolute inset-x-0 top-0 h-full bg-[#0f0f10] flex items-center justify-center"
            initial={{ y: reduceMotion ? 0 : "100%" }}
            animate={{ y: 0 }}
            exit={{ y: reduceMotion ? 0 : "-100%" }}
            transition={{ type: "spring", stiffness: 240, damping: 32 }}
          >
            <div className="absolute inset-0 bg-[radial-gradient(800px_500px_at_60%_30%,#ffc49433_0%,transparent_60%),radial-gradient(700px_500px_at_30%_70%,#feb47b2e_0%,transparent_55%),radial-gradient(600px_400px_at_70%_70%,#ff7e5f26_0%,transparent_60%)]" />
            {!reduceMotion && (
              <motion.div
                className="relative"
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.2 }}
              >
                <HandwrittenLogo />
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
