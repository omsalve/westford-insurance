"use client";

import { motion } from "framer-motion";
import { EASE } from "@/components/motion";

/** Brass curtain wipes off on every route change; the page eases in beneath it. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <motion.div
        className="curtain"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 0.9, ease: EASE }}
        aria-hidden
      />
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: EASE, delay: 0.25 }}>
        {children}
      </motion.div>
    </>
  );
}
