import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Home, Compass, TrendingUp, Star, User, Bookmark } from "lucide-react";
import { Dock, DockIcon } from "./dock";

export const DockNav = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { label: "Home", icon: <Home />, href: "/" },
    { label: "Explore", icon: <Compass />, href: "/explore" },
    { label: "Trending", icon: <TrendingUp />, href: "/trending" },
    { label: "Top Rated", icon: <Star />, href: "/top-rated" },
    { label: "Bookmarks", icon: <Bookmark />, href: "/bookmarks" },
    { label: "Profile", icon: <User />, href: "/profile" },
  ];

  return (
    <div className="hidden md:flex fixed bottom-8 left-1/2 -translate-x-1/2 z-50">
      <Dock magnification={60} distance={140} direction="middle">
        {navItems.map((item) => (
          <DockIcon
            key={item.label}
            onClick={() => navigate(item.href)}
            tooltip={item.label}
            isActive={location.pathname === item.href}
          >
            {item.icon}
          </DockIcon>
        ))}
      </Dock>
    </div>
  );
};
