import React from "react";
import { Button } from "./button";
import { cn } from "@/src/lib/utils";

interface ButtonWithIconProps {
  label: string;
  onClick?: () => void;
  icon?: React.ReactNode;
  variant?: "default" | "glass" | "secondary" | "outline";
  className?: string;
}

export const ButtonWithIcon = ({
  label,
  onClick,
  icon,
  variant = "default",
  className,
}: ButtonWithIconProps) => {
  return (
    <Button
      onClick={onClick}
      variant={variant}
      className={cn(
        "relative text-sm font-semibold rounded-full h-12 p-1 ps-6 pe-14 group transition-all duration-500 hover:ps-14 hover:pe-6 w-fit overflow-hidden active:scale-95",
        variant === "default" ? "bg-white text-black hover:bg-white/90" : "",
        className
      )}
    >
      <span className="relative z-10 transition-all duration-500">
        {label}
      </span>

      <div className={cn(
        "absolute right-1 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 group-hover:right-[calc(100%-44px)] group-hover:rotate-45",
        variant === "default" ? "bg-black text-white" : "bg-white text-black"
      )}>
        {icon}
      </div>
    </Button>
  );
};
