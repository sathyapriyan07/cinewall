import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { cn } from "@/src/lib/utils";

interface DisplayCardProps {
  title: string;
  description: string;
  image: string;
  className?: string;
  onClick?: () => void;
  style?: React.CSSProperties;
}

const DisplayCard: React.FC<DisplayCardProps> = ({ title, description, image, className, onClick, style }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -10 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      style={style}
      className={cn(
        "relative w-full max-w-[280px] sm:max-w-[320px] aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-300 border border-white/10",
        className
      )}
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
        style={{
          backgroundImage: `url(${image})`,
        }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
      
      {/* Content */}
      <div className="relative z-10 flex flex-col justify-end h-full p-6">
        <h3 className="text-xl font-bold text-white tracking-tight mb-1">
          {title}
        </h3>
        <p className="text-sm text-white/70 font-medium line-clamp-2">
          {description}
        </p>
      </div>
    </motion.div>
  );
};

interface DisplayCardsProps {
  cards: {
    title: string;
    description: string;
    image: string;
    path: string;
  }[];
}

export const DisplayCards = ({ cards }: DisplayCardsProps) => {
  const navigate = useNavigate();

  return (
    <div className="relative w-full py-12 flex items-center justify-center overflow-hidden">
      <div className="relative flex items-center justify-center w-full max-w-4xl px-4">
        {cards.map((card, index) => {
          // Stacking logic
          const offset = index * 24; // 24px offset for each card
          const zIndex = cards.length - index;
          const rotate = (index - 1) * 2; // Slight rotation for organic feel

          return (
            <DisplayCard
              key={index}
              title={card.title}
              description={card.description}
              image={card.image}
              onClick={() => navigate(card.path)}
              className={cn(
                "absolute transition-all duration-500",
                index === 0 ? "relative z-30" : ""
              )}
              style={{
                transform: `translateX(${offset}px) translateY(${offset}px) rotate(${rotate}deg)`,
                zIndex: zIndex,
                opacity: 1 - index * 0.15, // Fade out back cards
              }}
            />
          );
        })}
      </div>
    </div>
  );
};
