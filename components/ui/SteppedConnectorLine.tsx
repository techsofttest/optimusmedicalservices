"use client";

import { motion } from "framer-motion";

export function SteppedConnectorLine({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 500"
      fill="none"
      className={`pointer-events-none absolute inset-0 h-full w-full opacity-25 ${className}`}
      preserveAspectRatio="none"
    >
      <motion.path
        d="M0 36 H420 Q444 36 444 60 V210 Q444 234 468 234 H680 Q704 234 704 258 V370 Q704 394 728 394 H1200"
        stroke="#1278C1"
        strokeWidth="1.5"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 5.5, ease: "easeInOut" }}
      />
      <motion.path
        d="M180 26 L183 33 L190 36 L183 39 L180 46 L177 39 L170 36 L177 33 Z"
        fill="#1278C1"
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ delay: 0.8, duration: 0.45, ease: "easeOut" }}
        style={{ transformOrigin: "180px 36px" }}
      />
      <motion.path
        d="M444 130 L447 137 L454 140 L447 143 L444 150 L441 143 L434 140 L441 137 Z"
        fill="#8FC642"
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ delay: 2.3, duration: 0.45, ease: "easeOut" }}
        style={{ transformOrigin: "444px 140px" }}
      />
      <motion.path
        d="M704 304 L707 311 L714 314 L707 317 L704 324 L701 317 L694 314 L701 311 Z"
        fill="#1278C1"
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ delay: 3.8, duration: 0.45, ease: "easeOut" }}
        style={{ transformOrigin: "704px 314px" }}
      />
    </svg>
  );
}
