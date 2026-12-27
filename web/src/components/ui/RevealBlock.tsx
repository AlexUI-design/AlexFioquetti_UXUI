"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { REVEAL_TRANSITION, REVEAL_VIEWPORT } from "@/lib/motion";

interface RevealBlockProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function RevealBlock({ children, className, delay = 0 }: RevealBlockProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={REVEAL_VIEWPORT}
      transition={{ ...REVEAL_TRANSITION, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
