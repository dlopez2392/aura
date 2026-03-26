"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileNav from "@/components/MobileNav";
import Link from "next/link";

/* ───────────── sample data ───────────── */

const sources = [
  {
    id: 1,
    name: "Design Milk",
    url: "https://design-milk.com/feed",
    frequency: "Every 6 hours",
    lastScraped: "25 min ago",
    enabled: true,
    pinCount: 142,
  },
  {
    id: 2,
    name: "Dezeen",
    url: "https://dezeen.com/rss",
    frequency: "Every 12 hours",
    lastScraped: "3 h ago",
    enabled: true,
    pinCount: 89,
  },
  {
    id: 3,
    name: "Etsy Trending",
    url: "https://etsy.com/trending",
    frequency: "Every 24 hours",
    lastScraped: "8 h ago",
    enabled: false,
    pinCount: 214,
  },
];

const categoryFilters = [
  { label: "Interior Design", checked: true },
  { label: "Ceramics & Pottery", checked: true },
  { label: "Fashion & Textiles", checked: false },
  { label: "Photography", checked: true },
  { label: "Woodworking", checked: false },
  { label: "Illustration", checked: true },
];

const recentAutoPins = [
  {
    id: 1,
    thumbnail:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDr5ZPB30WU0740zD6Lxd6CnNuDADt6pEZSLo0DaS8OUK5TSZjjEcuuoUm9De_v7wj33yAs5165G3sL-ed2PenHNAIQt3X1Pgw9SpaztqDOCNWllJHMNkOOWfW7cEsie8kOOFKmZP3JiyYvPhfJhoqHGSQ0W3tQRV-aBIrNSdlmUa9LHrop7FNWhJPOlLGbEVcNaN_JHp8AbdMUAF-d1DGTYgCGXrc2XDnwIFppmVUJACkzkwClOO-NqUb0yoMEQGcZ5sx4Lw9IKF4",
    source: "Design Milk",
    sourceUrl: "https://design-milk.com/post/ceramic-vase",
    tags: ["ceramics", "handmade", "minimal"],
    confidence: 94,
    status: "pending" as const,
  },
  {
    id: 2,
    thumbnail:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDnCDzBJilpT3QbLdh5XujHe6DsjytXa8fNXxdDDbj-sYgZJjhr9zEHMnfVfVkUVHJmpmQog0avn_61bJdPy3GenBHbMmwilXFiCO1A_NkVGf3azD5tFLtkM3r4t1fCnUGn91Ruc4ahgzPohnRhF9yYz11StY97O45JCfXX3vZ9fwd0Ep1hVgf3InISxDo428T3gJcaEXjSzyb-Mqk0xFjUhN--V9LfPEabRt760VK6HvYpTW2ZswaM3cWG9a6Gstn1deAO39Tzqpw",
    source: "Dezeen",
    sourceUrl: "https://dezeen.com/post/shadow-architecture",
    tags: ["architecture", "minimal", "concrete"],
    confidence: 87,
    status: "approved" as const,
  },
  {
    id: 3,
    thumbnail:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA1izcGJwkOiR-NKqGdu7M2IpSzk57ok1Mii5TL8j_-H2E8IjzyUpTPNJ4QykNoZkM3KD-vJwjWGIidIU64sWo1DvEtM8PMWm3XpQAaooDiX9K3yUC_0oO_YlZ0_Ph9Zh36RkyMbeS-wnhipOKFUtdkv7igTVVbhFuiVZEonaydencKhR2atxN2I7OtC6AdVC0E8aIAE6F1HzoV38YPUupn8Yfgw78lEoSYXJo0HXAP64CBSgXo3ZdkzWHsXy38FOf6A-17aLO1-VI",
    source: "Etsy Trending",
    sourceUrl: "https://etsy.com/listing/organic-vessel",
    tags: ["pottery", "organic", "stoneware"],
    confidence: 91,
    status: "pending" as const,
  },
  {
    id: 4,
    thumbnail:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDfkx5i9UpuDetx79ssJ8GzCR7rtAEzZhSmEqz1DEMLSAtxG63CLpS42YNgAsut3X88TM5biI-RtqiLUhXsMOWiIe4Sj8AjYZK2hwtf6C7CnMRtIgSNMABx76oOcuy8hQcBjIAE4w6Wyh5ulj5E9L1fBco3Z-r_j_WA-ns9Toh2WbmLOVZZzZLEfL2Jn4xoMylY1YfD5M8kcBNW0EtxlUbpQkGsTcja2vMkntz-1OBNXjH_O-bvn80ABCUOYP9stw5bDdkw6b1pd8s",
    source: "Design Milk",
    sourceUrl: "https://design-milk.com/post/grain-texture",
    tags: ["woodworking", "texture", "craft"],
    confidence: 72,
    status: "rejected" as const,
  },
  {
    id: 5,
    thumbnail:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBjKHKpnow-SDDmshYMOjm_4lrI0GOSrs2UoR9bt4_zGerEbGLnROU_BWYq17MckbC1ILtbmoLhW7VXmbkRaelrLd1b8surSDkec8Y4HfAMciKPNE3ofMewjo7HmmDVKWMIfsECLkYsF6jxziIBmcDAA5DeMZh1IOsh1sAte06Xxtwffe8XLUw2VJKZSmgH1BmXeUM9rVSYCVbq3_cYLoo2aQ4HdYezJuk9C89oo8wSiMrGy6p20mvcEtm6iMzxoYq9DQtzFOhJUsE",
    source: "Dezeen",
    sourceUrl: "https://dezeen.com/post/light-study",
    tags: ["photography", "light", "interior"],
    confidence: 96,
    status: "approved" as const,
  },
  {
    id: 6,
    thumbnail:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCUgI0k6j4a6IcZw1ujcfPQ5bzH67mwWERbEkwx_odlZK9uqOJFESIGZDTi4rStWRUgHpNZKRP6GNM4eiqO0JQq2H31i6oW0kxp6HuEGZU_72GygTAj8sJDKRIllH2AxIjzFHX1M9TKzQW1cPupzJ-U0cLQhN0imHUvEeqbHtmq9tKr5ZGqYi3tD1waZHSIeo2MSFO-ivXMGTP9_eNJKcYJbnOTJg_ct-03_R-mcUvuVbWlZQPMjfWDlED5IWbgA9HBL_dZQFz-KNU",
    source: "Etsy Trending",
    sourceUrl: "https://etsy.com/listing/velvet-pillow",
    tags: ["textiles", "velvet", "home"],
    confidence: 68,
    status: "pending" as const,
  },
];

/* ───────────── component ───────────── */

export default function AutoPinsPage() {
  const [agentEnabled, setAgentEnabled] = useState(true);
  const [sourceStates, setSourceStates] = useState<Record<number, boolean>>(
    Object.fromEntries(sources.map((s) => [s.id, s.enabled]))
  );
  const [relevanceThreshold, setRelevanceThreshold] = useState(70);
  const [minResolution, setMinResolution] = useState(1200);
  const [aiAuthCheck, setAiAuthCheck] = useState(true);
  const [categoryChecks, setCategoryChecks] = useState<Record<string, boolean>>(
    Object.fromEntries(categoryFilters.map((c) => [c.label, c.checked]))
  );
  const [newSourceUrl, setNewSourceUrl] = useState("");

  const toggleSource = (id: number) =>
    setSourceStates((prev) => ({ ...prev, [id]: !prev[id] }));

  const toggleCategory = (label: string) =>
    setCategoryChecks((prev) => ({ ...prev, [label]: !prev[label] }));

  const confidenceColor = (score: number) => {
    if (score >= 90) return "bg-green-100 text-green-800";
    if (score >= 75) return "bg-amber-100 text-amber-800";
    return "bg-red-100 text-red-700";
  };

  const statusBadge = (status: "pending" | "approved" | "rejected") => {
    switch (status) {
      case "approved":
        return "bg-green-100 text-green-800";
      case "rejected":
        return "bg-red-100 text-red-700";
      default:
        return "bg-amber-100 text-amber-800";
    }
  };

  // Analytics
  const totalPinsThisWeek = recentAutoPins.length;
  const approvedCount = recentAutoPins.filter((p) => p.status === "approved").length;
  const approvalRate = Math.round((approvedCount / totalPinsThisWeek) * 100);
  const topCategories = ["Ceramics", "Architecture", "Photography"];

  return (
    <>
      <Navbar />
      <main className="max-w-screen-2xl mx-auto px-4 md:px-8 pt-10 pb-24">
        {/* Dashboard Header */}
        <section className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
          <div>
            <h1 className="font-[var(--font-headline)] text-4xl md:text-5xl text-primary editorial-shadow tracking-tight">
              Auto-Pin Agent
            </h1>
            <p className="text-on-surface-variant mt-2 text-lg max-w-2xl">
              Automatically discover and pin high-quality content from your favorite sources.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold ${
                agentEnabled
                  ? "bg-green-100 text-green-800"
                  : "bg-surface-container text-on-surface-variant"
              }`}
            >
              <span
                className={`w-2.5 h-2.5 rounded-full ${
                  agentEnabled ? "bg-green-500 animate-pulse" : "bg-on-surface-variant/40"
                }`}
              />
              {agentEnabled ? "Active" : "Paused"}
            </div>
            <button
              onClick={() => setAgentEnabled(!agentEnabled)}
              className={`relative w-14 h-8 rounded-full transition-colors ${
                agentEnabled ? "bg-primary" : "bg-surface-container-high"
              }`}
            >
              <span
                className={`absolute top-1 w-6 h-6 rounded-full bg-white shadow-md transition-transform ${
                  agentEnabled ? "left-7" : "left-1"
                }`}
              />
            </button>
          </div>
        </section>

        {/* Analytics Strip */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant/20 p-6 text-center">
            <p className="text-on-surface-variant text-sm font-medium mb-1">Pins This Week</p>
            <p className="font-[var(--font-headline)] text-4xl text-primary">{totalPinsThisWeek}</p>
          </div>
          <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant/20 p-6 text-center">
            <p className="text-on-surface-variant text-sm font-medium mb-1">Approval Rate</p>
            <p className="font-[var(--font-headline)] text-4xl text-primary">{approvalRate}%</p>
          </div>
          <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant/20 p-6 text-center">
            <p className="text-on-surface-variant text-sm font-medium mb-1">Top Categories</p>
            <div className="flex flex-wrap justify-center gap-2 mt-2">
              {topCategories.map((cat) => (
                <span
                  key={cat}
                  className="px-3 py-1 rounded-full bg-surface-container text-secondary text-xs font-semibold"
                >
                  {cat}
                </span>
              ))}
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Left Column: Sources + Filters */}
          <div className="lg:col-span-1 space-y-8">
            {/* Source Management */}
            <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant/20 p-6">
              <h2 className="font-[var(--font-headline)] text-xl text-primary mb-5 flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary">rss_feed</span>
                Connected Sources
              </h2>
              <div className="space-y-4">
                {sources.map((source) => (
                  <div
                    key={source.id}
                    className={`rounded-xl border p-4 transition-all ${
                      sourceStates[source.id]
                        ? "border-primary/30 bg-surface-container/20"
                        : "border-outline-variant/20 opacity-60"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-bold text-on-background text-sm">{source.name}</h3>
                      <button
                        onClick={() => toggleSource(source.id)}
                        className={`relative w-11 h-6 rounded-full transition-colors ${
                          sourceStates[source.id] ? "bg-primary" : "bg-surface-container-high"
                        }`}
                      >
                        <span
                          className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${
                            sourceStates[source.id] ? "left-5" : "left-0.5"
                          }`}
                        />
                      </button>
                    </div>
                    <p className="text-on-surface-variant text-xs truncate mb-1">{source.url}</p>
                    <div className="flex items-center gap-3 text-[10px] text-on-surface-variant/70">
                      <span className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-[12px]">schedule</span>
                        {source.frequency}
                      </span>
                      <span className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-[12px]">update</span>
                        {source.lastScraped}
                      </span>
                      <span className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-[12px]">push_pin</span>
                        {source.pinCount}
                      </span>
                    </div>
                  </div>
                ))}

                {/* Add Source */}
                <div className="rounded-xl border border-dashed border-outline-variant/40 p-4">
                  <p className="text-on-surface-variant text-xs font-semibold mb-2 flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px]">add_circle</span>
                    Add New Source
                  </p>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newSourceUrl}
                      onChange={(e) => setNewSourceUrl(e.target.value)}
                      placeholder="Paste RSS or page URL..."
                      className="flex-1 bg-surface-container border border-outline-variant/30 rounded-lg px-3 py-2 text-xs text-on-background placeholder:text-on-surface-variant/50 focus:outline-none focus:border-primary transition-colors"
                    />
                    <button className="px-4 py-2 rounded-lg bg-primary text-white text-xs font-bold hover:bg-primary/90 transition-colors">
                      Add
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Quality Filters */}
            <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant/20 p-6">
              <h2 className="font-[var(--font-headline)] text-xl text-primary mb-5 flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary">tune</span>
                Quality Filters
              </h2>

              {/* Min Resolution */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-semibold text-on-background">Min Image Resolution</label>
                  <span className="text-xs font-bold text-secondary">{minResolution}px</span>
                </div>
                <input
                  type="range"
                  min={400}
                  max={3000}
                  step={100}
                  value={minResolution}
                  onChange={(e) => setMinResolution(Number(e.target.value))}
                  className="w-full accent-primary"
                />
                <div className="flex justify-between text-[10px] text-on-surface-variant/60 mt-1">
                  <span>400px</span>
                  <span>3000px</span>
                </div>
              </div>

              {/* Relevance Threshold */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-semibold text-on-background">Relevance Score Threshold</label>
                  <span className="text-xs font-bold text-secondary">{relevanceThreshold}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={5}
                  value={relevanceThreshold}
                  onChange={(e) => setRelevanceThreshold(Number(e.target.value))}
                  className="w-full accent-primary"
                />
                <div className="flex justify-between text-[10px] text-on-surface-variant/60 mt-1">
                  <span>0%</span>
                  <span>100%</span>
                </div>
              </div>

              {/* Category Filters */}
              <div className="mb-6">
                <label className="text-sm font-semibold text-on-background block mb-3">Category Filters</label>
                <div className="grid grid-cols-1 gap-2">
                  {categoryFilters.map((cat) => (
                    <label
                      key={cat.label}
                      className="flex items-center gap-3 cursor-pointer group"
                    >
                      <input
                        type="checkbox"
                        checked={categoryChecks[cat.label]}
                        onChange={() => toggleCategory(cat.label)}
                        className="w-4 h-4 accent-primary rounded"
                      />
                      <span className="text-sm text-on-surface-variant group-hover:text-on-background transition-colors">
                        {cat.label}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* AI Authenticity Check */}
              <div className="flex items-center justify-between py-3 border-t border-outline-variant/15">
                <div>
                  <p className="text-sm font-semibold text-on-background">AI Authenticity Check</p>
                  <p className="text-[11px] text-on-surface-variant">Filter out AI-generated content</p>
                </div>
                <button
                  onClick={() => setAiAuthCheck(!aiAuthCheck)}
                  className={`relative w-11 h-6 rounded-full transition-colors ${
                    aiAuthCheck ? "bg-primary" : "bg-surface-container-high"
                  }`}
                >
                  <span
                    className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${
                      aiAuthCheck ? "left-5" : "left-0.5"
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Recent Auto-Pins */}
          <div className="lg:col-span-2">
            <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant/20 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-[var(--font-headline)] text-xl text-primary flex items-center gap-2">
                  <span className="material-symbols-outlined text-secondary">auto_fix_high</span>
                  Recent Auto-Pins
                </h2>
                <span className="text-on-surface-variant text-xs">
                  {recentAutoPins.filter((p) => p.status === "pending").length} pending review
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {recentAutoPins.map((pin) => (
                  <div
                    key={pin.id}
                    className="rounded-xl border border-outline-variant/20 overflow-hidden group hover:shadow-md transition-shadow bg-surface"
                  >
                    {/* Thumbnail */}
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <img
                        src={pin.thumbnail}
                        alt={`Auto-pin from ${pin.source}`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      {/* Confidence Badge */}
                      <span
                        className={`absolute top-2 right-2 px-2 py-0.5 rounded-full text-[10px] font-bold ${confidenceColor(
                          pin.confidence
                        )}`}
                      >
                        {pin.confidence}% match
                      </span>
                      {/* Status Badge */}
                      <span
                        className={`absolute top-2 left-2 px-2 py-0.5 rounded-full text-[10px] font-bold capitalize ${statusBadge(
                          pin.status
                        )}`}
                      >
                        {pin.status}
                      </span>
                    </div>

                    {/* Details */}
                    <div className="p-4">
                      <div className="flex items-center gap-1 mb-2">
                        <span className="material-symbols-outlined text-[14px] text-on-surface-variant">
                          language
                        </span>
                        <span className="text-xs text-on-surface-variant font-medium truncate">
                          {pin.source}
                        </span>
                      </div>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-1 mb-3">
                        {pin.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 rounded-full bg-surface-container text-on-surface-variant text-[10px] font-semibold"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>

                      {/* Actions */}
                      {pin.status === "pending" && (
                        <div className="flex gap-2">
                          <button className="flex-1 py-1.5 rounded-lg bg-primary text-white text-xs font-bold hover:bg-primary/90 transition-colors flex items-center justify-center gap-1">
                            <span className="material-symbols-outlined text-[14px]">check</span>
                            Approve
                          </button>
                          <button className="flex-1 py-1.5 rounded-lg border border-outline-variant/30 text-on-surface-variant text-xs font-semibold hover:border-red-300 hover:text-red-600 transition-colors flex items-center justify-center gap-1">
                            <span className="material-symbols-outlined text-[14px]">close</span>
                            Reject
                          </button>
                          <button className="py-1.5 px-2 rounded-lg border border-outline-variant/30 text-on-surface-variant hover:border-primary hover:text-primary transition-colors flex items-center justify-center">
                            <span className="material-symbols-outlined text-[14px]">edit</span>
                          </button>
                        </div>
                      )}
                      {pin.status === "approved" && (
                        <p className="text-green-700 text-xs font-semibold flex items-center gap-1">
                          <span className="material-symbols-outlined text-[14px]">check_circle</span>
                          Pinned to your boards
                        </p>
                      )}
                      {pin.status === "rejected" && (
                        <p className="text-red-600 text-xs font-semibold flex items-center gap-1">
                          <span className="material-symbols-outlined text-[14px]">block</span>
                          Filtered out
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <MobileNav />
    </>
  );
}
