"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/explore", label: "Explore" },
  { href: "/boards", label: "Boards" },
  { href: "/community", label: "Community" },
];

const menuLinks = [
  { href: "/profile", label: "My Taste Graph", icon: "psychology" },
  { href: "/boards", label: "My Boards", icon: "dashboard" },
  { href: "/autopins", label: "Auto-Pins", icon: "smart_toy" },
  { href: "/creator/artisan-woodworks", label: "Creator Studio", icon: "storefront" },
  { href: "/project/modern-bookshelf", label: "Projects", icon: "construction" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="sticky top-0 w-full z-50 bg-white/70 backdrop-blur-xl shadow-[0_40px_40px_-10px_rgba(69,22,70,0.06)]">
      <div className="flex justify-between items-center px-8 py-4 w-full max-w-screen-2xl mx-auto">
        <div className="flex items-center gap-12">
          <Link
            href="/"
            className="text-2xl font-[var(--font-headline)] italic text-purple-950"
          >
            Aura
          </Link>
          <div className="hidden md:flex gap-8 items-center">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`font-[var(--font-headline)] font-medium tracking-tight transition-transform duration-300 ease-in-out hover:scale-105 ${
                    isActive
                      ? "text-purple-900 border-b-2 border-purple-500 pb-1"
                      : "text-zinc-500"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="hidden md:flex bg-surface-container rounded-full px-4 py-2 items-center gap-2">
            <span
              className="material-symbols-outlined text-on-surface-variant"
              style={{ fontSize: 18 }}
            >
              search
            </span>
            <input
              className="bg-transparent border-none focus:ring-0 focus:outline-none text-sm w-48 font-[var(--font-body)]"
              placeholder="Search aesthetics..."
              type="text"
            />
          </div>
          <button className="material-symbols-outlined text-purple-900 cursor-pointer transition-all duration-300 hover:scale-105 relative">
            notifications
            <span className="absolute top-0 right-0 w-2 h-2 bg-secondary rounded-full" />
          </button>
          {/* User avatar with dropdown menu */}
          <div className="relative" ref={menuRef}>
            <div
              onClick={() => setMenuOpen(!menuOpen)}
              className="w-10 h-10 rounded-full bg-secondary-container overflow-hidden border-2 border-primary-fixed cursor-pointer hover:scale-105 transition-transform duration-300"
            >
              <img
                alt="User Profile"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDYtzS5uJd3MClu8jvCcfQANvjdnwM34OqPQuPqI6KsTLu6SJo8_W_c36KsC3VNzO_HLEMKyyXpLuyJB7NhhxDgrcwFBONCL5fya2x_McjPnXUsPMi7fylqmg0tUQfSw9qWaUoDt67ahfO1t8OONS1zVSaFrZCe-9f59C7GXljlZpH4Dm2FJMPXPLVtCKDacJCyqP6IkBpUchvwzEnSiVqiyls9tsVJUPFbFmNDAyWS-6hKOoTiGO-VMJM8cuo4AGbjp4WcUYIDGyk"
              />
            </div>
            {menuOpen && (
              <div className="absolute right-0 top-14 w-64 bg-white/95 backdrop-blur-xl rounded-2xl shadow-[0_20px_60px_-15px_rgba(69,22,70,0.25)] border border-purple-100/50 py-3 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="px-5 py-3 border-b border-purple-100/40">
                  <p className="font-bold text-on-background text-sm">Sophia Laurent</p>
                  <p className="text-xs text-on-surface-variant">@sophia_creates</p>
                </div>
                {menuLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-3 px-5 py-3 hover:bg-purple-50 transition-colors"
                  >
                    <span className="material-symbols-outlined text-secondary text-[20px]">
                      {link.icon}
                    </span>
                    <span className="text-sm font-medium text-on-background">{link.label}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
