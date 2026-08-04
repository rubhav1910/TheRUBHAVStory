"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface FadeUpProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  yOffset?: number;
}

export default function FadeUp({
  children,
  delay = 0,
  duration = 0.8,
  yOffset = 35,
}: FadeUpProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration,
        delay,
        ease: [0.25, 1, 0.5, 1], // Custom smooth cubic-bezier for a royal feel
      }}
      className="will-change-[transform,opacity]"
    >
      {children}
    </motion.div>
  );
}