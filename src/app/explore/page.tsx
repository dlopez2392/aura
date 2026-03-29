"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileNav from "@/components/MobileNav";
import Link from "next/link";

const categories = ["Art", "DIY", "Woodworking", "Fashion", "Photography", "Interior"];

interface Pin {
  id: string;
  title: string;
  description: string | null;
  imageUrl: string;
  sourceUrl: string;
  sourceName: string;
  author: string | null;
  tags: string;
  contentType: string;
  status: string;
  matchScore: number | null;
  category: string | null;
  price: number | null;
  currency: string | null;
}

// Fallback cards when API has no data
const fallbackCards = [
  {
    id: "f1",
    title: "Ephemeral Violets",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDr5ZPB30WU0740zD6Lxd6CnNuDADt6pEZSLo0DaS8OUK5TSZjjEcuuoUm9De_v7wj33yAs5165G3sL-ed2PenHNAIQt3X1Pgw9SpaztqDOCNWllJHMNkOOWfW7cEsie8kOOFKmZP3JiyYvPhfJhoqHGSQ0W3tQRV-aBIrNSdlmUa9LHrop7FNWhJPOlLGbEVcNaN_JHp8AbdMUAF-d1DGTYgCGXrc2XDnwIFppmVUJACkzkwClOO-NqUb0yoMEQGcZ5sx4Lw9IKF4",
    author: "Artisan Collective",
    contentType: "real",
    sourceName: "Aura",
    sourceUrl: "#",
    description: null, tags: "[]", status: "approved", matchScore: null, category: null, price: null, currency: null,
  },
  {
    id: "f2",
    title: "Shadow Geometry",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDnCDzBJilpT3QbLdh5XujHe6DsjytXa8fNXxdDDbj-sYgZJjhr9zEHMnfVfVkUVHJmpmQog0avn_61bJdPy3GenBHbMmwilXFiCO1A_NkVGf3azD5tFLtkM3r4t1fCnUGn91Ruc4ahgzPohnRhF9yYz11StY97O45JCfXX3vZ9fwd0Ep1hVgf3InISxDo428T3gJcaEXjSzyb-Mqk0xFjUhN--V9LfPEabRt760VK6HvYpTW2ZswaM3cWG9a6Gstn1deAO39Tzqpw",
    author: "Creative Hub",
    contentType: "ai",
    sourceName: "Aura",
    sourceUrl: "#",
    description: null, tags: "[]", status: "approved", matchScore: null, category: null, price: null, currency: null,
  },
];

export default function ExplorePage() {
  const [activeTab, setActiveTab] = useState<"foryou" | "trending">("foryou");
  const [contentFilter, setContentFilter] = useState<"all" | "real" | "ai">("all");
  const [searchMode, setSearchMode] = useState<"text" | "image" | "voice">("text");
  const [pins, setPins] = useState<Pin[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/pins?limit=50")
      .then((res) => res.json())
      .then((data) => {
        setPins(data.pins && data.pins.length > 0 ? data.pins : fallbackCards);
        setLoading(false);
      })
      .catch(() => {
        setPins(fallbackCards);
        setLoading(false);
      });
  }, []);

  const filteredPins = pins.filter(
    (pin) => contentFilter === "all" || pin.contentType === contentFilter
  );

  return (
    <>
      <Navbar />
      <main className="max-w-screen-2xl mx-auto px-8 pt-10 pb-24">
        {/* Multi-Modal Search Bar */}
        <section className="mb-8">
          <div className="flex items-center gap-3 bg-surface-container rounded-2xl px-6 py-4 max-w-3xl mx-auto shadow-sm">
            <span className="material-symbols-outlined text-on-surface-variant">search</span>
            <input
              className="flex-1 bg-transparent border-none focus:ring-0 focus:outline-none text-base font-[var(--font-body)]"
              placeholder={
                searchMode === "text"
                  ? "Search by text, style, mood..."
                  : searchMode === "image"
                  ? "Describe the image you're looking for..."
                  : "Tap mic to search by voice..."
              }
              type="text"
            />
            <div className="flex items-center gap-1 border-l border-outline-variant/30 pl-3">
              <button
                onClick={() => setSearchMode("text")}
                className={`p-2 rounded-full transition-colors ${
                  searchMode === "text" ? "bg-primary text-white" : "text-on-surface-variant hover:bg-surface-container-high"
                }`}
                title="Text search"
              >
                <span className="material-symbols-outlined text-[20px]">text_fields</span>
              </button>
              <button
                onClick={() => setSearchMode("image")}
                className={`p-2 rounded-full transition-colors ${
                  searchMode === "image" ? "bg-primary text-white" : "text-on-surface-variant hover:bg-surface-container-high"
                }`}
                title="Image search"
              >
                <span className="material-symbols-outlined text-[20px]">image_search</span>
              </button>
              <button
                onClick={() => setSearchMode("voice")}
                className={`p-2 rounded-full transition-colors ${
                  searchMode === "voice" ? "bg-primary text-white" : "text-on-surface-variant hover:bg-surface-container-high"
                }`}
                title="Voice search"
              >
                <span className="material-symbols-outlined text-[20px]">mic</span>
              </button>
            </div>
          </div>
          {searchMode === "image" && (
            <div className="max-w-3xl mx-auto mt-3 flex items-center justify-center gap-4 p-6 border-2 border-dashed border-primary-fixed-dim/40 rounded-xl bg-primary-fixed/10">
              <span className="material-symbols-outlined text-4xl text-primary-fixed-dim">cloud_upload</span>
              <div>
                <p className="font-semibold text-on-background">Drop an image or click to upload</p>
                <p className="text-sm text-on-surface-variant">Find visually similar pins using AI</p>
              </div>
            </div>
          )}
        </section>

        {/* Filter Bar */}
        <section className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-12">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 p-1.5 bg-surface-container rounded-full w-fit">
              <button
                onClick={() => setActiveTab("foryou")}
                className={`px-8 py-2.5 rounded-full font-bold text-sm transition-all ${
                  activeTab === "foryou"
                    ? "bg-surface-container-lowest text-primary shadow-sm"
                    : "text-on-surface-variant font-medium hover:bg-surface-container-high"
                }`}
              >
                For You
              </button>
              <button
                onClick={() => setActiveTab("trending")}
                className={`px-8 py-2.5 rounded-full font-bold text-sm transition-all ${
                  activeTab === "trending"
                    ? "bg-surface-container-lowest text-primary shadow-sm"
                    : "text-on-surface-variant font-medium hover:bg-surface-container-high"
                }`}
              >
                Trending
              </button>
            </div>
            {/* Real vs AI Content Toggle */}
            <div className="hidden md:flex items-center gap-1.5 p-1 bg-surface-container rounded-full">
              <button
                onClick={() => setContentFilter("all")}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                  contentFilter === "all"
                    ? "bg-white text-primary shadow-sm"
                    : "text-on-surface-variant hover:bg-surface-container-high"
                }`}
              >
                All
              </button>
              <button
                onClick={() => setContentFilter("real")}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1 ${
                  contentFilter === "real"
                    ? "bg-green-50 text-green-700 shadow-sm"
                    : "text-on-surface-variant hover:bg-surface-container-high"
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-green-500" />
                Real
              </button>
              <button
                onClick={() => setContentFilter("ai")}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1 ${
                  contentFilter === "ai"
                    ? "bg-violet-50 text-violet-700 shadow-sm"
                    : "text-on-surface-variant hover:bg-surface-container-high"
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-violet-500" />
                AI
              </button>
            </div>
          </div>
          <div className="flex items-center gap-3 overflow-x-auto pb-2">
            {categories.map((cat) => (
              <button
                key={cat}
                className="whitespace-nowrap px-6 py-2 rounded-full border border-outline-variant/30 bg-surface-container-lowest text-on-surface-variant text-sm font-semibold hover:border-primary transition-all duration-300"
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        {/* Masonry Grid */}
        <section className="masonry-grid">
          {filteredPins.map((pin) => (
            <div key={pin.id} className="masonry-item group relative">
              <a href={pin.sourceUrl} target="_blank" rel="noopener noreferrer">
                <div className="relative overflow-hidden rounded-xl bg-surface-container transition-all duration-500 group-hover:shadow-[0_20px_40px_-15px_rgba(69,22,70,0.15)] group-hover:-translate-y-1">
                  <img
                    alt={pin.title}
                    className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    src={pin.imageUrl}
                  />
                  {/* Content Type Badge */}
                  <div className="absolute top-3 left-3">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider backdrop-blur-md ${
                      pin.contentType === "ai"
                        ? "bg-violet-500/80 text-white"
                        : "bg-green-500/80 text-white"
                    }`}>
                      {pin.contentType === "ai" ? "AI Generated" : "Handmade"}
                    </span>
                  </div>
                  {/* Source Badge */}
                  <div className="absolute top-3 right-3">
                    <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-black/40 text-white backdrop-blur-md">
                      {pin.sourceName}
                    </span>
                  </div>
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-6">
                    <div className="flex justify-end gap-2">
                      <button className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-primary shadow-lg hover:bg-white transition-colors">
                        <span className="material-symbols-outlined text-[20px]">bookmark</span>
                      </button>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="px-5 py-2 rounded-full bg-primary text-white text-xs font-bold uppercase tracking-wider shadow-lg">
                        Quick View
                      </span>
                      <button className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-error shadow-lg hover:bg-white transition-colors">
                        <span
                          className="material-symbols-outlined text-[20px]"
                          style={{ fontVariationSettings: "'FILL' 1" }}
                        >
                          favorite
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
                <div className="mt-4 px-2">
                  <h3 className="text-on-background font-bold text-lg leading-tight line-clamp-2">
                    {pin.title}
                  </h3>
                  <p className="text-on-surface-variant text-sm mt-1">
                    {pin.author ? (
                      <>By <span className="font-semibold text-primary">{pin.author}</span></>
                    ) : (
                      <span className="font-semibold text-primary">{pin.sourceName}</span>
                    )}
                  </p>
                  {pin.price && (
                    <p className="text-primary font-bold mt-1">
                      {pin.currency || "$"}{pin.price.toFixed(2)}
                    </p>
                  )}
                </div>
              </a>
            </div>
          ))}
        </section>

        {/* Loading / Empty State */}
        {loading ? (
          <div className="flex flex-col items-center justify-center mt-20 gap-4">
            <div className="flex gap-2">
              <span className="w-2 h-2 rounded-full bg-primary-fixed-dim animate-bounce" />
              <span className="w-2 h-2 rounded-full bg-primary-fixed-dim animate-bounce" style={{ animationDelay: "0.2s" }} />
              <span className="w-2 h-2 rounded-full bg-primary-fixed-dim animate-bounce" style={{ animationDelay: "0.4s" }} />
            </div>
            <p className="text-on-surface-variant/60 font-medium tracking-widest uppercase text-sm">
              Curating more inspiration
            </p>
          </div>
        ) : filteredPins.length === 0 ? (
          <div className="flex flex-col items-center justify-center mt-20 gap-4">
            <span className="material-symbols-outlined text-5xl text-on-surface-variant/30">search_off</span>
            <p className="text-on-surface-variant/60 font-medium">No pins match this filter</p>
          </div>
        ) : null}
      </main>

      {/* FAB */}
      <button className="fixed bottom-8 right-8 md:bottom-12 md:right-12 w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary text-white shadow-xl flex items-center justify-center hover:scale-110 transition-transform z-40">
        <span className="material-symbols-outlined text-3xl">add</span>
      </button>

      <Footer />
      <MobileNav />
    </>
  );
}
