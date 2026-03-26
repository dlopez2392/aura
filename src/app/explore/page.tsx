"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileNav from "@/components/MobileNav";
import Link from "next/link";

const categories = ["Art", "DIY", "Woodworking", "Fashion", "Photography", "Interior"];

const cards = [
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDr5ZPB30WU0740zD6Lxd6CnNuDADt6pEZSLo0DaS8OUK5TSZjjEcuuoUm9De_v7wj33yAs5165G3sL-ed2PenHNAIQt3X1Pgw9SpaztqDOCNWllJHMNkOOWfW7cEsie8kOOFKmZP3JiyYvPhfJhoqHGSQ0W3tQRV-aBIrNSdlmUa9LHrop7FNWhJPOlLGbEVcNaN_JHp8AbdMUAF-d1DGTYgCGXrc2XDnwIFppmVUJACkzkwClOO-NqUb0yoMEQGcZ5sx4Lw9IKF4",
    title: "Ephemeral Violets",
    by: "Artisan Collective",
    type: "real" as const,
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDnCDzBJilpT3QbLdh5XujHe6DsjytXa8fNXxdDDbj-sYgZJjhr9zEHMnfVfVkUVHJmpmQog0avn_61bJdPy3GenBHbMmwilXFiCO1A_NkVGf3azD5tFLtkM3r4t1fCnUGn91Ruc4ahgzPohnRhF9yYz11StY97O45JCfXX3vZ9fwd0Ep1hVgf3InISxDo428T3gJcaEXjSzyb-Mqk0xFjUhN--V9LfPEabRt760VK6HvYpTW2ZswaM3cWG9a6Gstn1deAO39Tzqpw",
    title: "Shadow Geometry",
    by: "Creative Hub",
    type: "ai" as const,
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuA1izcGJwkOiR-NKqGdu7M2IpSzk57ok1Mii5TL8j_-H2E8IjzyUpTPNJ4QykNoZkM3KD-vJwjWGIidIU64sWo1DvEtM8PMWm3XpQAaooDiX9K3yUC_0oO_YlZ0_Ph9Zh36RkyMbeS-wnhipOKFUtdkv7igTVVbhFuiVZEonaydencKhR2atxN2I7OtC6AdVC0E8aIAE6F1HzoV38YPUupn8Yfgw78lEoSYXJo0HXAP64CBSgXo3ZdkzWHsXy38FOf6A-17aLO1-VI",
    title: "Organic Vessel Series",
    by: "Studio Form",
    type: "real" as const,
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDfkx5i9UpuDetx79ssJ8GzCR7rtAEzZhSmEqz1DEMLSAtxG63CLpS42YNgAsut3X88TM5biI-RtqiLUhXsMOWiIe4Sj8AjYZK2hwtf6C7CnMRtIgSNMABx76oOcuy8hQcBjIAE4w6Wyh5ulj5E9L1fBco3Z-r_j_WA-ns9Toh2WbmLOVZZzZLEfL2Jn4xoMylY1YfD5M8kcBNW0EtxlUbpQkGsTcja2vMkntz-1OBNXjH_O-bvn80ABCUOYP9stw5bDdkw6b1pd8s",
    title: "The Grain Voice",
    by: "Handcrafted Stories",
    type: "real" as const,
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCUgI0k6j4a6IcZw1ujcfPQ5bzH67mwWERbEkwx_odlZK9uqOJFESIGZDTi4rStWRUgHpNZKRP6GNM4eiqO0JQq2H31i6oW0kxp6HuEGZU_72GygTAj8sJDKRIllH2AxIjzFHX1M9TKzQW1cPupzJ-U0cLQhN0imHUvEeqbHtmq9tKr5ZGqYi3tD1waZHSIeo2MSFO-ivXMGTP9_eNJKcYJbnOTJg_ct-03_R-mcUvuVbWlZQPMjfWDlED5IWbgA9HBL_dZQFz-KNU",
    title: "Velvet Structures",
    by: "Vogue Digital",
    type: "ai" as const,
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBjKHKpnow-SDDmshYMOjm_4lrI0GOSrs2UoR9bt4_zGerEbGLnROU_BWYq17MckbC1ILtbmoLhW7VXmbkRaelrLd1b8surSDkec8Y4HfAMciKPNE3ofMewjo7HmmDVKWMIfsECLkYsF6jxziIBmcDAA5DeMZh1IOsh1sAte06Xxtwffe8XLUw2VJKZSmgH1BmXeUM9rVSYCVbq3_cYLoo2aQ4HdYezJuk9C89oo8wSiMrGy6p20mvcEtm6iMzxoYq9DQtzFOhJUsE",
    title: "Morning Light Ritual",
    by: "Clara Montes",
    type: "real" as const,
  },
];

export default function ExplorePage() {
  const [activeTab, setActiveTab] = useState<"foryou" | "trending">("foryou");
  const [contentFilter, setContentFilter] = useState<"all" | "real" | "ai">("all");
  const [searchMode, setSearchMode] = useState<"text" | "image" | "voice">("text");
  const [showSearchModal, setShowSearchModal] = useState(false);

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
          {cards
            .filter((card) => contentFilter === "all" || card.type === contentFilter)
            .map((card) => (
            <div key={card.title} className="masonry-item group relative">
              <Link href="/item/walnut-lounge-chair">
                <div className="relative overflow-hidden rounded-xl bg-surface-container transition-all duration-500 group-hover:shadow-[0_20px_40px_-15px_rgba(69,22,70,0.15)] group-hover:-translate-y-1">
                  <img
                    alt={card.title}
                    className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    src={card.src}
                  />
                  {/* Content Type Badge */}
                  <div className="absolute top-3 left-3">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider backdrop-blur-md ${
                      card.type === "ai"
                        ? "bg-violet-500/80 text-white"
                        : "bg-green-500/80 text-white"
                    }`}>
                      {card.type === "ai" ? "AI Generated" : "Handmade"}
                    </span>
                  </div>
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-6">
                    <div className="flex justify-end gap-2">
                      <button className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-primary shadow-lg hover:bg-white transition-colors">
                        <span className="material-symbols-outlined text-[20px]">
                          bookmark
                        </span>
                      </button>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="px-5 py-2 rounded-full bg-primary text-white text-xs font-bold uppercase tracking-wider shadow-lg">
                        Quick View
                      </span>
                      <button className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-error shadow-lg hover:bg-white transition-colors">
                        <span
                          className="material-symbols-outlined text-[20px]"
                          style={{
                            fontVariationSettings: "'FILL' 1",
                          }}
                        >
                          favorite
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
                <div className="mt-4 px-2">
                  <h3 className="text-on-background font-bold text-lg leading-tight">
                    {card.title}
                  </h3>
                  <p className="text-on-surface-variant text-sm mt-1">
                    By{" "}
                    <span className="font-semibold text-primary">{card.by}</span>
                  </p>
                </div>
              </Link>
            </div>
          ))}
        </section>

        {/* Loading Indicator */}
        <div className="flex flex-col items-center justify-center mt-20 gap-4">
          <div className="flex gap-2">
            <span className="w-2 h-2 rounded-full bg-primary-fixed-dim animate-bounce" />
            <span
              className="w-2 h-2 rounded-full bg-primary-fixed-dim animate-bounce"
              style={{ animationDelay: "0.2s" }}
            />
            <span
              className="w-2 h-2 rounded-full bg-primary-fixed-dim animate-bounce"
              style={{ animationDelay: "0.4s" }}
            />
          </div>
          <p className="text-on-surface-variant/60 font-medium tracking-widest uppercase text-sm">
            Curating more inspiration
          </p>
        </div>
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
