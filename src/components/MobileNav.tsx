"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { href: "/", icon: "home", label: "Home" },
  { href: "/explore", icon: "explore", label: "Explore" },
  { href: "/boards", icon: "dashboard", label: "Boards" },
  { href: "/community", icon: "forum", label: "Social" },
  { href: "/profile", icon: "person", label: "Profile" },
];

export default function MobileNav() {
  const pathname = usePathname();

  return (
    <nav className="md:hidden fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pb-6 pt-3 bg-white/80 backdrop-blur-2xl shadow-2xl z-50 rounded-t-[3rem]">
      {tabs.map((tab) => {
        const isActive = pathname === tab.href;
        return (
          <Link
            key={tab.href}
            href={tab.href}
            className={`flex flex-col items-center justify-center transition-transform active:scale-95 ${
              isActive
                ? "bg-purple-100 text-purple-900 rounded-full px-6 py-2"
                : "text-zinc-400 hover:bg-purple-50"
            }`}
          >
            <span
              className="material-symbols-outlined"
              style={
                isActive
                  ? { fontVariationSettings: "'FILL' 1" }
                  : undefined
              }
            >
              {tab.icon}
            </span>
            <span className="text-[10px] font-bold uppercase tracking-widest">
              {tab.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
