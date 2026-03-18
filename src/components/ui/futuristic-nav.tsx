import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Home, Compass, Bookmark, User, Search } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { cn } from "@/src/lib/utils";

const items = [
  { id: 0, icon: <Home size={22} />, label: "Home", path: "/" },
  { id: 1, icon: <Compass size={22} />, label: "Explore", path: "/explore" },
  { id: 2, icon: <Bookmark size={22} />, label: "Saved", path: "/saved" },
  { id: 3, icon: <User size={22} />, label: "Profile", path: "/profile" },
];

export const FuturisticNav = () => {
  const [active, setActive] = useState(0);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const currentIndex = items.findIndex(
      (item) => item.path === location.pathname
    );
    if (currentIndex !== -1) setActive(currentIndex);
  }, [location.pathname]);

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 md:hidden">
      <div className="relative flex items-center gap-2 px-3 py-3 bg-black/40 backdrop-blur-2xl border border-white/10 rounded-full shadow-2xl">
        {/* Animated Glow / Indicator */}
        <motion.div
          className="absolute h-10 w-10 bg-gradient-to-r from-emerald-500/40 to-emerald-400/20 blur-xl rounded-full"
          animate={{
            x: active * 54 + 12, // Adjusted for spacing
          }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
        />

        {items.map((item, index) => {
          const isActive = active === index;
          return (
            <motion.button
              key={item.id}
              onClick={() => {
                setActive(index);
                navigate(item.path);
              }}
              whileTap={{ scale: 0.9 }}
              className={cn(
                "relative flex items-center justify-center w-11 h-11 rounded-full transition-colors duration-300",
                isActive ? "text-emerald-400" : "text-white/60 hover:text-white"
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="nav-active"
                  className="absolute inset-0 bg-white/10 rounded-full"
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                />
              )}
              <span className="relative z-10">{item.icon}</span>
              
              <AnimatePresence>
                {isActive && (
                  <motion.span
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-black/80 backdrop-blur-md border border-white/10 rounded-lg text-[10px] font-bold uppercase tracking-widest text-emerald-400 whitespace-nowrap"
                  >
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};
