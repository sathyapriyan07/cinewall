import React from 'react';
import { Instagram, Twitter, Github, Mail, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface FooterLink {
  label: string;
  href: string;
}

interface SocialLink {
  label: string;
  href: string;
  icon: React.ReactNode;
}

interface FooterProps {
  logoSrc?: string;
  companyName?: string;
  description?: string;
  usefulLinks?: FooterLink[];
  socialLinks?: SocialLink[];
  newsletterTitle?: string;
}

export const Footer = ({
  companyName = "CineWall",
  description = "Discover and download high-quality movie, series, and celebrity wallpapers in stunning resolutions.",
  usefulLinks = [
    { label: "Home", href: "/" },
    { label: "Explore", href: "/explore" },
    { label: "Trending", href: "/" },
    { label: "Top Rated", href: "/" },
  ],
  socialLinks = [
    { label: "Instagram", href: "#", icon: <Instagram size={20} /> },
    { label: "Twitter", href: "#", icon: <Twitter size={20} /> },
    { label: "GitHub", href: "#", icon: <Github size={20} /> },
  ],
  newsletterTitle = "Get latest wallpapers updates",
}: FooterProps) => {
  return (
    <footer className="relative w-full bg-black/80 backdrop-blur-xl border-t border-white/10 pt-16 pb-32 md:pb-16 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand Section */}
        <div className="flex flex-col items-center sm:items-start text-center sm:text-left space-y-6">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center shadow-[0_0_20px_rgba(16,185,129,0.4)]">
              <div className="w-4 h-4 bg-white rounded-sm" />
            </div>
            <span className="text-2xl font-bold tracking-tighter text-white">{companyName}</span>
          </div>
          <p className="text-white/60 text-sm leading-relaxed max-w-xs">
            {description}
          </p>
          <div className="flex items-center space-x-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all duration-300"
                aria-label={social.label}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Navigation Links */}
        <div className="flex flex-col items-center sm:items-start text-center sm:text-left space-y-6">
          <h4 className="text-sm font-bold uppercase tracking-widest text-emerald-400">Navigation</h4>
          <nav className="flex flex-col space-y-4">
            {usefulLinks.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className="text-white/60 hover:text-white text-sm transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Legal/Support */}
        <div className="flex flex-col items-center sm:items-start text-center sm:text-left space-y-6">
          <h4 className="text-sm font-bold uppercase tracking-widest text-emerald-400">Support</h4>
          <nav className="flex flex-col space-y-4">
            <a href="#" className="text-white/60 hover:text-white text-sm transition-colors duration-200">Privacy Policy</a>
            <a href="#" className="text-white/60 hover:text-white text-sm transition-colors duration-200">Terms of Service</a>
            <a href="#" className="text-white/60 hover:text-white text-sm transition-colors duration-200">Cookie Policy</a>
            <a href="#" className="text-white/60 hover:text-white text-sm transition-colors duration-200">Contact Us</a>
          </nav>
        </div>

        {/* Newsletter Section */}
        <div className="flex flex-col items-center sm:items-start text-center sm:text-left space-y-6">
          <h4 className="text-sm font-bold uppercase tracking-widest text-emerald-400">Newsletter</h4>
          <p className="text-white/60 text-sm">{newsletterTitle}</p>
          <div className="w-full max-w-xs relative group">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all duration-300"
            />
            <button className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center text-white hover:bg-emerald-400 transition-colors shadow-lg">
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
        <p className="text-white/40 text-xs">
          © {new Date().getFullYear()} {companyName}. All rights reserved.
        </p>
        <div className="flex items-center space-x-6 text-xs text-white/40">
          <span>Powered by TMDB</span>
          <div className="w-1 h-1 bg-white/20 rounded-full" />
          <span>Made with ❤️ for Cinema</span>
        </div>
      </div>
    </footer>
  );
};
