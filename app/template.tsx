"use client";
import { ScrollEffects } from "@/components/controls";
import { motion } from "motion/react";
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.main
      id="main"
      initial={{ y: 4 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.22 }}
    >
      {children}
      <ScrollEffects />
    </motion.main>
  );
}
