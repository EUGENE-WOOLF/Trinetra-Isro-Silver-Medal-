"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

export default function MacButton({
  children,
  onClick,
}: {
  children: ReactNode;
  onClick?: () => void;
}) {
  return (
    <motion.button
      onClick={onClick}
      whileTap={{
        scale: 0.85,
        rotate: -2,
      }}
      whileHover={{
        scale: 1.08,
        boxShadow: "0 8px 22px rgba(0,0,0,0.25)",
      }}
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 18,
      }}
      className="
        flex items-center gap-2 
        px-4 py-2 
        rounded-xl 
        font-medium 
        text-blue-700
        backdrop-blur-md
        bg-white/80
        hover:bg-white
        transition-colors
      "
    >
      {children}
    </motion.button>
  );
}
