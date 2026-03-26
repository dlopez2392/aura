import Link from "next/link";

const footerLinks = ["About", "Press", "Privacy", "Terms", "Contact"];

export default function Footer() {
  return (
    <footer className="bg-zinc-50 w-full py-16 px-8 mt-20">
      <div className="flex flex-col md:flex-row justify-between items-center max-w-7xl mx-auto gap-8">
        <div className="space-y-4 text-center md:text-left">
          <span className="font-[var(--font-headline)] italic text-3xl text-purple-950 block">
            Aura
          </span>
          <p className="text-zinc-600 text-sm tracking-wide">
            &copy; 2024 Aura Digital Curator
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-8">
          {footerLinks.map((label) => (
            <Link
              key={label}
              href="#"
              className="text-zinc-600 hover:text-purple-500 transition-colors duration-200 text-sm tracking-wide"
            >
              {label}
            </Link>
          ))}
        </div>
        <div className="flex gap-4">
          <span className="material-symbols-outlined text-purple-950 cursor-pointer hover:scale-110 transition-transform">
            share
          </span>
          <span className="material-symbols-outlined text-purple-950 cursor-pointer hover:scale-110 transition-transform">
            rss_feed
          </span>
        </div>
      </div>
    </footer>
  );
}
