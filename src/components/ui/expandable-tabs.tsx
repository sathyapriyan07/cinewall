import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LucideIcon } from "lucide-react";
import { cn } from "@/src/lib/utils";

interface Tab {
  title: string;
  icon: LucideIcon;
}

interface ExpandableTabsProps {
  tabs: Tab[];
  activeTab?: number;
  onChange?: (index: number) => void;
  className?: string;
  activeColor?: string;
}

export const ExpandableTabs = ({
  tabs,
  activeTab: controlledActiveTab,
  onChange,
  className,
  activeColor = "text-white",
}: ExpandableTabsProps) => {
  const [internalActiveTab, setInternalActiveTab] = useState(0);
  
  const activeTab = controlledActiveTab !== undefined ? controlledActiveTab : internalActiveTab;

  const handleTabClick = (index: number) => {
    if (controlledActiveTab === undefined) {
      setInternalActiveTab(index);
    }
    onChange?.(index);
  };

  return (
    <div
      className={cn(
        "flex items-center gap-2 p-1 bg-white/10 backdrop-blur-xl border border-white/10 rounded-full w-fit max-w-full overflow-x-auto no-scrollbar",
        className
      )}
    >
      {tabs.map((tab, index) => {
        const isActive = activeTab === index;
        const Icon = tab.icon;

        return (
          <motion.button
            key={tab.title}
            onClick={() => handleTabClick(index)}
            className={cn(
              "relative flex items-center gap-2 px-4 py-2 rounded-full transition-colors duration-300",
              isActive ? activeColor : "text-white/50 hover:text-white/80"
            )}
            initial={false}
          >
            {isActive && (
              <motion.div
                layoutId="active-tab-bg"
                className="absolute inset-0 bg-white/20 backdrop-blur-md rounded-full"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
            
            <div className="relative z-10 flex items-center gap-2">
              <Icon size={18} className={cn("transition-transform duration-300", isActive && "scale-110")} />
              <AnimatePresence mode="wait">
                {isActive && (
                  <motion.span
                    initial={{ opacity: 0, width: 0, x: -10 }}
                    animate={{ opacity: 1, width: "auto", x: 0 }}
                    exit={{ opacity: 0, width: 0, x: -10 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="text-sm font-bold tracking-tight whitespace-nowrap"
                  >
                    {tab.title}
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
          </motion.button>
        );
      })}
    </div>
  );
};
