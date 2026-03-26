"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileNav from "@/components/MobileNav";

/* ── Data ────────────────────────────────────────────────────────── */

const styleClusters = [
  { label: "Modern Minimalist", pct: 85, color: "from-primary to-secondary" },
  { label: "Brutalist", pct: 72, color: "from-secondary to-tertiary" },
  { label: "Organic Forms", pct: 65, color: "from-tertiary to-primary" },
  { label: "Warm Neutrals", pct: 58, color: "from-primary-fixed-dim to-secondary" },
  { label: "Japanese Zen", pct: 45, color: "from-secondary to-primary-fixed-dim" },
];

const behaviorSignals = [
  { label: "Hover Time", icon: "visibility", value: 4.2, unit: "s avg", pct: 70 },
  { label: "Save Rate", icon: "bookmark", value: 18, unit: "%", pct: 54 },
  { label: "Zoom Frequency", icon: "zoom_in", value: 3.1, unit: "x / session", pct: 62 },
  { label: "Return Visits", icon: "replay", value: 2.8, unit: "x / week", pct: 56 },
];

const colorHeatmap = [
  { hex: "#451646", label: "Deep Plum", pct: 92 },
  { hex: "#e8d5b7", label: "Warm Sand", pct: 78 },
  { hex: "#2d2d2d", label: "Charcoal", pct: 71 },
  { hex: "#8b7355", label: "Walnut", pct: 65 },
  { hex: "#c4a882", label: "Latte", pct: 58 },
  { hex: "#f5f0eb", label: "Ivory", pct: 50 },
  { hex: "#873da6", label: "Orchid", pct: 44 },
  { hex: "#556b2f", label: "Olive", pct: 38 },
];

const timelineEntries = [
  { month: "Oct 2025", label: "Maximalist Phase", thumb: "https://lh3.googleusercontent.com/aida-public/AB6AXuDr5ZPB30WU0740zD6Lxd6CnNuDADt6pEZSLo0DaS8OUK5TSZjjEcuuoUm9De_v7wj33yAs5165G3sL-ed2PenHNAIQt3X1Pgw9SpaztqDOCNWllJHMNkOOWfW7cEsie8kOOFKmZP3JiyYvPhfJhoqHGSQ0W3tQRV-aBIrNSdlmUa9LHrop7FNWhJPOlLGbEVcNaN_JHp8AbdMUAF-d1DGTYgCGXrc2XDnwIFppmVUJACkzkwClOO-NqUb0yoMEQGcZ5sx4Lw9IKF4" },
  { month: "Nov 2025", label: "Warm Minimalism", thumb: "https://lh3.googleusercontent.com/aida-public/AB6AXuDnCDzBJilpT3QbLdh5XujHe6DsjytXa8fNXxdDDbj-sYgZJjhr9zEHMnfVfVkUVHJmpmQog0avn_61bJdPy3GenBHbMmwilXFiCO1A_NkVGf3azD5tFLtkM3r4t1fCnUGn91Ruc4ahgzPohnRhF9yYz11StY97O45JCfXX3vZ9fwd0Ep1hVgf3InISxDo428T3gJcaEXjSzyb-Mqk0xFjUhN--V9LfPEabRt760VK6HvYpTW2ZswaM3cWG9a6Gstn1deAO39Tzqpw" },
  { month: "Dec 2025", label: "Japandi Fusion", thumb: "https://lh3.googleusercontent.com/aida-public/AB6AXuA1izcGJwkOiR-NKqGdu7M2IpSzk57ok1Mii5TL8j_-H2E8IjzyUpTPNJ4QykNoZkM3KD-vJwjWGIidIU64sWo1DvEtM8PMWm3XpQAaooDiX9K3yUC_0oO_YlZ0_Ph9Zh36RkyMbeS-wnhipOKFUtdkv7igTVVbhFuiVZEonaydencKhR2atxN2I7OtC6AdVC0E8aIAE6F1HzoV38YPUupn8Yfgw78lEoSYXJo0HXAP64CBSgXo3ZdkzWHsXy38FOf6A-17aLO1-VI" },
  { month: "Jan 2026", label: "Brutalist Curiosity", thumb: "https://lh3.googleusercontent.com/aida-public/AB6AXuDfkx5i9UpuDetx79ssJ8GzCR7rtAEzZhSmEqz1DEMLSAtxG63CLpS42YNgAsut3X88TM5biI-RtqiLUhXsMOWiIe4Sj8AjYZK2hwtf6C7CnMRtIgSNMABx76oOcuy8hQcBjIAE4w6Wyh5ulj5E9L1fBco3Z-r_j_WA-ns9Toh2WbmLOVZZzZLEfL2Jn4xoMylY1YfD5M8kcBNW0EtxlUbpQkGsTcja2vMkntz-1OBNXjH_O-bvn80ABCUOYP9stw5bDdkw6b1pd8s" },
  { month: "Feb 2026", label: "Organic Modern", thumb: "https://lh3.googleusercontent.com/aida-public/AB6AXuCUgI0k6j4a6IcZw1ujcfPQ5bzH67mwWERbEkwx_odlZK9uqOJFESIGZDTi4rStWRUgHpNZKRP6GNM4eiqO0JQq2H31i6oW0kxp6HuEGZU_72GygTAj8sJDKRIllH2AxIjzFHX1M9TKzQW1cPupzJ-U0cLQhN0imHUvEeqbHtmq9tKr5ZGqYi3tD1waZHSIeo2MSFO-ivXMGTP9_eNJKcYJbnOTJg_ct-03_R-mcUvuVbWlZQPMjfWDlED5IWbgA9HBL_dZQFz-KNU" },
  { month: "Mar 2026", label: "Modern Minimalist", thumb: "https://lh3.googleusercontent.com/aida-public/AB6AXuBjKHKpnow-SDDmshYMOjm_4lrI0GOSrs2UoR9bt4_zGerEbGLnROU_BWYq17MckbC1ILtbmoLhW7VXmbkRaelrLd1b8surSDkec8Y4HfAMciKPNE3ofMewjo7HmmDVKWMIfsECLkYsF6jxziIBmcDAA5DeMZh1IOsh1sAte06Xxtwffe8XLUw2VJKZSmgH1BmXeUM9rVSYCVbq3_cYLoo2aQ4HdYezJuk9C89oo8wSiMrGy6p20mvcEtm6iMzxoYq9DQtzFOhJUsE" },
];

const budgetLabels = ["Low", "Mid", "High", "Luxury"] as const;

/* ── Page ─────────────────────────────────────────────────────────── */

export default function ProfilePage() {
  // Style cluster weights
  const [clusterWeights, setClusterWeights] = useState<Record<string, number>>(
    Object.fromEntries(styleClusters.map((c) => [c.label, c.pct]))
  );

  // Budget
  const [budgetIndex, setBudgetIndex] = useState(1);
  const [showPrices, setShowPrices] = useState(true);

  // Preference toggles
  const [freshness, setFreshness] = useState(50); // 0 = Evergreen, 100 = Trending
  const [discovery, setDiscovery] = useState(35); // 0 = Safe, 100 = Wild cards
  const [showMore, setShowMore] = useState(true);
  const [showLess, setShowLess] = useState(false);

  return (
    <>
      <Navbar />

      <main className="max-w-screen-xl mx-auto px-6 md:px-10 pt-8 pb-28">
        {/* ───── 1. Taste Profile Header ───── */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-secondary to-primary-fixed-dim p-8 md:p-12 mb-14 shadow-[0_24px_64px_-16px_rgba(69,22,70,0.35)]">
          {/* Glass sheen */}
          <div className="absolute inset-0 bg-white/5 backdrop-blur-[2px] pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
            {/* Avatar */}
            <div className="relative shrink-0">
              <div className="w-28 h-28 rounded-full bg-gradient-to-br from-white/30 to-white/10 backdrop-blur-md border-2 border-white/30 flex items-center justify-center text-white shadow-lg">
                <span className="material-symbols-outlined text-5xl">person</span>
              </div>
              <span className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-surface-container-lowest flex items-center justify-center shadow-md">
                <span className="material-symbols-outlined text-primary text-lg">verified</span>
              </span>
            </div>

            {/* Info */}
            <div className="text-center md:text-left flex-1">
              <h1 className="text-3xl md:text-4xl font-[var(--font-headline)] font-bold text-white tracking-tight">
                Alex Rivera
              </h1>
              <p className="mt-1 text-white/70 font-[var(--font-body)] text-base tracking-wide">
                Your Aesthetic DNA
              </p>
              <p className="mt-2 text-white/50 text-sm font-[var(--font-body)]">
                Member since October 2025
              </p>
            </div>

            {/* Stats */}
            <div className="flex gap-8 md:gap-10">
              {[
                { value: "1,247", label: "Pins Saved" },
                { value: "18", label: "Boards" },
                { value: "326", label: "Followers" },
              ].map((s) => (
                <div key={s.label} className="text-center">
                  <p className="text-2xl font-bold text-white font-[var(--font-headline)]">{s.value}</p>
                  <p className="text-xs text-white/60 font-[var(--font-body)] mt-1 uppercase tracking-widest">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ───── 2. Style Clusters ───── */}
        <section className="mb-14">
          <div className="flex items-center gap-3 mb-6">
            <span className="material-symbols-outlined text-secondary text-2xl">hub</span>
            <h2 className="text-2xl font-[var(--font-headline)] font-bold text-on-surface tracking-tight">
              Style Clusters
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {styleClusters.map((cluster) => {
              const weight = clusterWeights[cluster.label] ?? cluster.pct;
              return (
                <button
                  key={cluster.label}
                  onClick={() =>
                    setClusterWeights((prev) => ({
                      ...prev,
                      [cluster.label]: prev[cluster.label] >= 100 ? 10 : prev[cluster.label] + 5,
                    }))
                  }
                  className="group relative overflow-hidden rounded-2xl bg-surface-container-lowest border border-outline-variant/20 p-5 text-left transition-all duration-300 hover:shadow-[0_12px_32px_-8px_rgba(69,22,70,0.18)] hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
                >
                  {/* Glass highlight */}
                  <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-white/40 to-transparent pointer-events-none rounded-t-2xl" />

                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-[var(--font-headline)] font-bold text-on-surface text-base">
                        {cluster.label}
                      </span>
                      <span className="text-sm font-bold text-secondary font-[var(--font-body)]">
                        {weight}%
                      </span>
                    </div>

                    {/* Progress bar */}
                    <div className="h-2.5 rounded-full bg-surface-container overflow-hidden">
                      <div
                        className={`h-full rounded-full bg-gradient-to-r ${cluster.color} transition-all duration-500`}
                        style={{ width: `${weight}%` }}
                      />
                    </div>
                    <p className="text-xs text-on-surface-variant mt-2.5 font-[var(--font-body)]">
                      Click to adjust weight
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* ───── 3. Budget Awareness ───── */}
        <section className="mb-14">
          <div className="flex items-center gap-3 mb-6">
            <span className="material-symbols-outlined text-secondary text-2xl">payments</span>
            <h2 className="text-2xl font-[var(--font-headline)] font-bold text-on-surface tracking-tight">
              Budget Awareness
            </h2>
          </div>

          <div className="rounded-2xl bg-surface-container-lowest border border-outline-variant/20 p-6 md:p-8 shadow-sm">
            {/* Price Range */}
            <div className="mb-8">
              <label className="block text-sm font-bold text-on-surface font-[var(--font-body)] mb-4 uppercase tracking-wider">
                Price Range Preference
              </label>
              <input
                type="range"
                min={0}
                max={3}
                step={1}
                value={budgetIndex}
                onChange={(e) => setBudgetIndex(Number(e.target.value))}
                className="w-full h-2 rounded-full appearance-none cursor-pointer accent-secondary bg-surface-container"
              />
              <div className="flex justify-between mt-2">
                {budgetLabels.map((lbl, i) => (
                  <span
                    key={lbl}
                    className={`text-xs font-[var(--font-body)] font-semibold transition-colors ${
                      i === budgetIndex ? "text-secondary" : "text-on-surface-variant/50"
                    }`}
                  >
                    {lbl}
                  </span>
                ))}
              </div>
            </div>

            {/* Show Prices Toggle */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-bold text-on-surface font-[var(--font-body)]">Show prices on cards</p>
                <p className="text-xs text-on-surface-variant font-[var(--font-body)] mt-0.5">
                  Display estimated prices on explore feed
                </p>
              </div>
              <button
                onClick={() => setShowPrices(!showPrices)}
                className={`relative w-12 h-7 rounded-full transition-colors duration-300 ${
                  showPrices ? "bg-secondary" : "bg-surface-container-high"
                }`}
              >
                <span
                  className={`absolute top-0.5 left-0.5 w-6 h-6 rounded-full bg-white shadow-md transition-transform duration-300 ${
                    showPrices ? "translate-x-5" : "translate-x-0"
                  }`}
                />
              </button>
            </div>
          </div>
        </section>

        {/* ───── 4. Behavior Signals ───── */}
        <section className="mb-14">
          <div className="flex items-center gap-3 mb-6">
            <span className="material-symbols-outlined text-secondary text-2xl">monitoring</span>
            <h2 className="text-2xl font-[var(--font-headline)] font-bold text-on-surface tracking-tight">
              Behavior Signals
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {behaviorSignals.map((sig) => (
              <div
                key={sig.label}
                className="rounded-2xl bg-surface-container-lowest border border-outline-variant/20 p-5 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center">
                    <span className="material-symbols-outlined text-secondary text-xl">{sig.icon}</span>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-on-surface font-[var(--font-body)]">{sig.label}</p>
                    <p className="text-xs text-on-surface-variant font-[var(--font-body)]">
                      {sig.value} {sig.unit}
                    </p>
                  </div>
                </div>
                <div className="h-2 rounded-full bg-surface-container overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-secondary to-primary transition-all duration-700"
                    style={{ width: `${sig.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Color Preference Heatmap */}
          <div className="mt-6 rounded-2xl bg-surface-container-lowest border border-outline-variant/20 p-6 shadow-sm">
            <p className="text-sm font-bold text-on-surface font-[var(--font-body)] mb-4 uppercase tracking-wider">
              Color Preference Heatmap
            </p>
            <div className="flex flex-wrap gap-3">
              {colorHeatmap.map((c) => (
                <div key={c.hex} className="flex flex-col items-center gap-1.5 group">
                  <div
                    className="w-12 h-12 rounded-xl border-2 border-white shadow-md transition-transform group-hover:scale-110 group-hover:shadow-lg"
                    style={{ backgroundColor: c.hex }}
                  />
                  <span className="text-[10px] text-on-surface-variant font-[var(--font-body)] font-semibold">
                    {c.pct}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ───── 5. Taste Evolution Timeline ───── */}
        <section className="mb-14">
          <div className="flex items-center gap-3 mb-6">
            <span className="material-symbols-outlined text-secondary text-2xl">timeline</span>
            <h2 className="text-2xl font-[var(--font-headline)] font-bold text-on-surface tracking-tight">
              Taste Evolution
            </h2>
          </div>

          <div className="relative rounded-2xl bg-surface-container-lowest border border-outline-variant/20 p-6 shadow-sm overflow-x-auto">
            {/* Horizontal line */}
            <div className="absolute top-[72px] left-6 right-6 h-0.5 bg-gradient-to-r from-primary/30 via-secondary/50 to-primary-fixed-dim/30" />

            <div className="flex gap-6 min-w-max pb-2">
              {timelineEntries.map((entry, i) => (
                <div key={entry.month} className="flex flex-col items-center w-36 relative">
                  {/* Thumbnail */}
                  <div className="w-16 h-16 rounded-xl overflow-hidden border-2 border-surface-container shadow-md mb-4 bg-surface-container">
                    <img
                      src={entry.thumb}
                      alt={entry.label}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Node */}
                  <div
                    className={`w-4 h-4 rounded-full border-2 border-white shadow-md z-10 ${
                      i === timelineEntries.length - 1
                        ? "bg-secondary ring-4 ring-secondary/20"
                        : "bg-primary-fixed-dim"
                    }`}
                  />

                  {/* Label */}
                  <p className="mt-3 text-xs font-bold text-on-surface font-[var(--font-body)] text-center">
                    {entry.label}
                  </p>
                  <p className="text-[10px] text-on-surface-variant font-[var(--font-body)] mt-0.5">
                    {entry.month}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ───── 6. Explicit Preference Controls ───── */}
        <section className="mb-14">
          <div className="flex items-center gap-3 mb-6">
            <span className="material-symbols-outlined text-secondary text-2xl">tune</span>
            <h2 className="text-2xl font-[var(--font-headline)] font-bold text-on-surface tracking-tight">
              Preference Controls
            </h2>
          </div>

          <div className="rounded-2xl bg-surface-container-lowest border border-outline-variant/20 p-6 md:p-8 shadow-sm space-y-8">
            {/* Quick actions */}
            <div>
              <p className="text-sm font-bold text-on-surface font-[var(--font-body)] mb-4 uppercase tracking-wider">
                Quick Actions
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => setShowMore(!showMore)}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold transition-all duration-300 ${
                    showMore
                      ? "bg-secondary text-white shadow-md"
                      : "bg-surface-container text-on-surface-variant hover:bg-surface-container-high"
                  }`}
                >
                  <span className="material-symbols-outlined text-lg">thumb_up</span>
                  Show me more like this
                </button>
                <button
                  onClick={() => setShowLess(!showLess)}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold transition-all duration-300 ${
                    showLess
                      ? "bg-error text-white shadow-md"
                      : "bg-surface-container text-on-surface-variant hover:bg-surface-container-high"
                  }`}
                >
                  <span className="material-symbols-outlined text-lg">thumb_down</span>
                  Show me less like this
                </button>
              </div>
            </div>

            {/* Content Freshness */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm font-bold text-on-surface font-[var(--font-body)]">Content Freshness</p>
                <span className="text-xs text-secondary font-bold font-[var(--font-body)]">
                  {freshness < 33 ? "Evergreen" : freshness < 66 ? "Balanced" : "Trending"}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={freshness}
                onChange={(e) => setFreshness(Number(e.target.value))}
                className="w-full h-2 rounded-full appearance-none cursor-pointer accent-secondary bg-surface-container"
              />
              <div className="flex justify-between mt-1.5">
                <span className="text-[10px] text-on-surface-variant font-[var(--font-body)] uppercase tracking-widest">
                  Evergreen
                </span>
                <span className="text-[10px] text-on-surface-variant font-[var(--font-body)] uppercase tracking-widest">
                  Trending
                </span>
              </div>
            </div>

            {/* Discovery Mode */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm font-bold text-on-surface font-[var(--font-body)]">Discovery Mode</p>
                <span className="text-xs text-secondary font-bold font-[var(--font-body)]">
                  {discovery < 33 ? "Safe Picks" : discovery < 66 ? "Balanced" : "Wild Cards"}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={discovery}
                onChange={(e) => setDiscovery(Number(e.target.value))}
                className="w-full h-2 rounded-full appearance-none cursor-pointer accent-secondary bg-surface-container"
              />
              <div className="flex justify-between mt-1.5">
                <span className="text-[10px] text-on-surface-variant font-[var(--font-body)] uppercase tracking-widest">
                  Safe Picks
                </span>
                <span className="text-[10px] text-on-surface-variant font-[var(--font-body)] uppercase tracking-widest">
                  Wild Cards
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <MobileNav />
    </>
  );
}
