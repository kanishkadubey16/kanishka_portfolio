"use client";

import { motion } from "framer-motion";

export function ScrollIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1, duration: 1 }}
      className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
    >
      <span className="text-[10px] uppercase tracking-widest text-slate font-medium">Scroll</span>
      <div className="w-[1px] h-12 bg-charcoal-elevated overflow-hidden relative">
        <motion.div
          animate={{ y: [0, 48, 48] }}
          transition={{
            repeat: Infinity,
            duration: 1.5,
            ease: "easeInOut",
          }}
          className="absolute top-0 left-0 w-full h-1/2 bg-copper"
        />
      </div>
    </motion.div>
  );
}
