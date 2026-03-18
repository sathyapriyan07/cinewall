import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/src/lib/utils";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";

interface PersonCardProps {
  id: number;
  name: string;
  role?: string;
  image: string;
  bio?: string;
  position?: "left" | "right";
}

export const PersonCard: React.FC<PersonCardProps> = ({
  id,
  name,
  role,
  image,
  bio,
  position = "left",
}) => {
  const navigate = useNavigate();
  const [firstName, ...rest] = name.split(" ");
  const lastName = rest.join(" ");

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      onClick={() => navigate(`/person/${id}`)}
      className={cn(
        "group relative flex flex-col md:flex-row items-center gap-8 md:gap-16 py-12 border-b border-white/5 cursor-pointer",
        position === "right" && "md:flex-row-reverse"
      )}
    >
      {/* Image Container */}
      <div className="relative h-80 w-full md:h-96 md:w-72 shrink-0 overflow-hidden rounded-2xl md:rounded-3xl bg-white/5">
        <img
          src={image}
          alt={name}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      </div>

      {/* Content Container */}
      <div className="flex flex-col justify-center w-full md:w-[60%] space-y-4 text-center md:text-left">
        <div className={cn("space-y-1", position === "right" && "md:text-right")}>
          <h3 className="text-4xl md:text-6xl font-bold tracking-tighter text-white">
            <span className="block opacity-60 font-medium text-2xl md:text-3xl mb-1">{firstName}</span>
            <span className="block">{lastName}</span>
          </h3>
          {role && (
            <p className="text-emerald-500 font-bold uppercase tracking-widest text-xs md:text-sm">
              {role}
            </p>
          )}
        </div>

        {bio && (
          <p className={cn(
            "text-white/40 text-sm md:text-base leading-relaxed line-clamp-3 md:line-clamp-4",
            position === "right" && "md:text-right"
          )}>
            {bio}
          </p>
        )}

        <div className={cn(
          "flex items-center space-x-2 text-white font-bold group-hover:text-emerald-500 transition-colors pt-4",
          position === "right" ? "md:justify-end" : "justify-center md:justify-start"
        )}>
          <span>View Profile</span>
          <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
        </div>
      </div>
    </motion.div>
  );
};
