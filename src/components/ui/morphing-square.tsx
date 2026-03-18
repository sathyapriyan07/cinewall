import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/src/lib/utils";

interface MorphingSquareProps {
  message?: string;
  messagePlacement?: "bottom" | "right";
  className?: string;
}

export const MorphingSquare = ({
  message,
  messagePlacement = "bottom",
  className,
}: MorphingSquareProps) => {
  return (
    <div
      className={cn(
        "flex items-center justify-center gap-4",
        messagePlacement === "bottom" ? "flex-col" : "flex-row",
        className
      )}
    >
      <motion.div
        className="relative w-10 h-10 sm:w-12 sm:h-12"
        animate={{
          scale: [1, 1.1, 1],
          rotate: [0, 90, 180, 270, 360],
          borderRadius: ["20%", "50%", "20%"],
        }}
        transition={{
          duration: 3,
          ease: "easeInOut",
          repeat: Infinity,
        }}
      >
        {/* Main Square */}
        <div className="absolute inset-0 bg-white/80 backdrop-blur-md rounded-lg shadow-[0_0_20px_rgba(255,255,255,0.3)] border border-white/20" />
        
        {/* Inner Glow */}
        <div className="absolute inset-2 bg-emerald-500/20 rounded-md blur-sm" />
        
        {/* Center Dot */}
        <div className="absolute inset-[40%] bg-emerald-500 rounded-full shadow-[0_0_10px_rgba(16,185,129,0.6)]" />
      </motion.div>

      {message && (
        <motion.p
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xs font-bold uppercase tracking-[0.2em] text-white/60"
        >
          {message}
        </motion.p>
      )}
    </div>
  );
};
