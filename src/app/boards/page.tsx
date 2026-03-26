"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileNav from "@/components/MobileNav";
import Link from "next/link";

/* ------------------------------------------------------------------ */
/*  Sample Data                                                        */
/* ------------------------------------------------------------------ */

const sampleImages = [
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDr5ZPB30WU0740zD6Lxd6CnNuDADt6pEZSLo0DaS8OUK5TSZjjEcuuoUm9De_v7wj33yAs5165G3sL-ed2PenHNAIQt3X1Pgw9SpaztqDOCNWllJHMNkOOWfW7cEsie8kOOFKmZP3JiyYvPhfJhoqHGSQ0W3tQRV-aBIrNSdlmUa9LHrop7FNWhJPOlLGbEVcNaN_JHp8AbdMUAF-d1DGTYgCGXrc2XDnwIFppmVUJACkzkwClOO-NqUb0yoMEQGcZ5sx4Lw9IKF4",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDnCDzBJilpT3QbLdh5XujHe6DsjytXa8fNXxdDDbj-sYgZJjhr9zEHMnfVfVkUVHJmpmQog0avn_61bJdPy3GenBHbMmwilXFiCO1A_NkVGf3azD5tFLtkM3r4t1fCnUGn91Ruc4ahgzPohnRhF9yYz11StY97O45JCfXX3vZ9fwd0Ep1hVgf3InISxDo428T3gJcaEXjSzyb-Mqk0xFjUhN--V9LfPEabRt760VK6HvYpTW2ZswaM3cWG9a6Gstn1deAO39Tzqpw",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuA1izcGJwkOiR-NKqGdu7M2IpSzk57ok1Mii5TL8j_-H2E8IjzyUpTPNJ4QykNoZkM3KD-vJwjWGIidIU64sWo1DvEtM8PMWm3XpQAaooDiX9K3yUC_0oO_YlZ0_Ph9Zh36RkyMbeS-wnhipOKFUtdkv7igTVVbhFuiVZEonaydencKhR2atxN2I7OtC6AdVC0E8aIAE6F1HzoV38YPUupn8Yfgw78lEoSYXJo0HXAP64CBSgXo3ZdkzWHsXy38FOf6A-17aLO1-VI",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDfkx5i9UpuDetx79ssJ8GzCR7rtAEzZhSmEqz1DEMLSAtxG63CLpS42YNgAsut3X88TM5biI-RtqiLUhXsMOWiIe4Sj8AjYZK2hwtf6C7CnMRtIgSNMABx76oOcuy8hQcBjIAE4w6Wyh5ulj5E9L1fBco3Z-r_j_WA-ns9Toh2WbmLOVZZzZLEfL2Jn4xoMylY1YfD5M8kcBNW0EtxlUbpQkGsTcja2vMkntz-1OBNXjH_O-bvn80ABCUOYP9stw5bDdkw6b1pd8s",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCUgI0k6j4a6IcZw1ujcfPQ5bzH67mwWERbEkwx_odlZK9uqOJFESIGZDTi4rStWRUgHpNZKRP6GNM4eiqO0JQq2H31i6oW0kxp6HuEGZU_72GygTAj8sJDKRIllH2AxIjzFHX1M9TKzQW1cPupzJ-U0cLQhN0imHUvEeqbHtmq9tKr5ZGqYi3tD1waZHSIeo2MSFO-ivXMGTP9_eNJKcYJbnOTJg_ct-03_R-mcUvuVbWlZQPMjfWDlED5IWbgA9HBL_dZQFz-KNU",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBjKHKpnow-SDDmshYMOjm_4lrI0GOSrs2UoR9bt4_zGerEbGLnROU_BWYq17MckbC1ILtbmoLhW7VXmbkRaelrLd1b8surSDkec8Y4HfAMciKPNE3ofMewjo7HmmDVKWMIfsECLkYsF6jxziIBmcDAA5DeMZh1IOsh1sAte06Xxtwffe8XLUw2VJKZSmgH1BmXeUM9rVSYCVbq3_cYLoo2aQ4HdYezJuk9C89oo8wSiMrGy6p20mvcEtm6iMzxoYq9DQtzFOhJUsE",
];

interface CanvasItem {
  id: string;
  title: string;
  image: string;
  x: number;
  y: number;
  w: number;
  h: number;
  note?: string;
}

interface Comment {
  id: string;
  user: string;
  avatar: string;
  text: string;
  time: string;
}

interface Board {
  id: string;
  title: string;
  description: string;
  pinCount: number;
  isPrivate: boolean;
  collaborators: { name: string; color: string }[];
  coverImages: string[];
  subBoards: string[];
  canvasItems: CanvasItem[];
  comments: Comment[];
}

const boards: Board[] = [
  {
    id: "kitchen",
    title: "Kitchen Renovation",
    description: "Ideas for the modern farmhouse kitchen remodel",
    pinCount: 47,
    isPrivate: false,
    collaborators: [
      { name: "Anna", color: "#8b5cf6" },
      { name: "Mark", color: "#ec4899" },
    ],
    coverImages: [sampleImages[0], sampleImages[1], sampleImages[2], sampleImages[3]],
    subBoards: ["Countertops", "Backsplash", "Lighting"],
    canvasItems: [
      { id: "k1", title: "Marble island", image: sampleImages[0], x: 2, y: 1, w: 2, h: 2, note: "Love the veining" },
      { id: "k2", title: "Brass fixtures", image: sampleImages[1], x: 5, y: 1, w: 1, h: 2 },
      { id: "k3", title: "Open shelving", image: sampleImages[2], x: 1, y: 4, w: 2, h: 1 },
      { id: "k4", title: "Pendant lights", image: sampleImages[3], x: 4, y: 3, w: 2, h: 2 },
      { id: "k5", title: "Tile pattern", image: sampleImages[4], x: 7, y: 1, w: 1, h: 1 },
    ],
    comments: [
      { id: "c1", user: "Anna", avatar: "A", text: "I love the marble island! Can we get a sample?", time: "2h ago" },
      { id: "c2", user: "Mark", avatar: "M", text: "Agreed. The brass fixtures pair beautifully.", time: "1h ago" },
      { id: "c3", user: "You", avatar: "Y", text: "Let me check pricing for the pendant lights too.", time: "30m ago" },
    ],
  },
  {
    id: "office",
    title: "Modern Office",
    description: "Minimalist workspace design concepts",
    pinCount: 32,
    isPrivate: false,
    collaborators: [{ name: "Sara", color: "#06b6d4" }],
    coverImages: [sampleImages[4], sampleImages[5], sampleImages[0], sampleImages[2]],
    subBoards: ["Desks", "Storage", "Decor"],
    canvasItems: [
      { id: "o1", title: "Standing desk", image: sampleImages[4], x: 1, y: 1, w: 2, h: 2 },
      { id: "o2", title: "Monitor arm", image: sampleImages[5], x: 4, y: 1, w: 1, h: 1 },
      { id: "o3", title: "Bookshelf wall", image: sampleImages[0], x: 3, y: 3, w: 2, h: 2 },
      { id: "o4", title: "Task lighting", image: sampleImages[2], x: 6, y: 2, w: 2, h: 1 },
    ],
    comments: [
      { id: "c4", user: "Sara", avatar: "S", text: "The standing desk is a must-have!", time: "5h ago" },
    ],
  },
  {
    id: "wedding",
    title: "Wedding Mood",
    description: "Ethereal garden wedding inspiration",
    pinCount: 89,
    isPrivate: true,
    collaborators: [
      { name: "Lily", color: "#f59e0b" },
      { name: "Jake", color: "#10b981" },
      { name: "Mom", color: "#ef4444" },
    ],
    coverImages: [sampleImages[2], sampleImages[3], sampleImages[5], sampleImages[1]],
    subBoards: ["Flowers", "Venues", "Dresses", "Invitations"],
    canvasItems: [
      { id: "w1", title: "Arch florals", image: sampleImages[2], x: 1, y: 1, w: 3, h: 2 },
      { id: "w2", title: "Table setting", image: sampleImages[3], x: 5, y: 1, w: 2, h: 1 },
      { id: "w3", title: "Venue facade", image: sampleImages[5], x: 2, y: 4, w: 2, h: 2 },
      { id: "w4", title: "Color palette", image: sampleImages[1], x: 5, y: 3, w: 1, h: 1 },
    ],
    comments: [
      { id: "c5", user: "Lily", avatar: "L", text: "These florals are PERFECT.", time: "1d ago" },
      { id: "c6", user: "Mom", avatar: "M", text: "Beautiful! What about the centerpieces?", time: "6h ago" },
    ],
  },
  {
    id: "wardrobe",
    title: "Capsule Wardrobe",
    description: "30-piece seasonal wardrobe curation",
    pinCount: 28,
    isPrivate: true,
    collaborators: [],
    coverImages: [sampleImages[1], sampleImages[4], sampleImages[3], sampleImages[0]],
    subBoards: ["Spring", "Autumn"],
    canvasItems: [
      { id: "cw1", title: "Trench coat", image: sampleImages[1], x: 1, y: 1, w: 1, h: 2 },
      { id: "cw2", title: "Linen set", image: sampleImages[4], x: 3, y: 1, w: 2, h: 1 },
      { id: "cw3", title: "Ankle boots", image: sampleImages[3], x: 3, y: 3, w: 1, h: 1 },
    ],
    comments: [],
  },
  {
    id: "art",
    title: "Art Collection",
    description: "Contemporary pieces for the gallery wall",
    pinCount: 56,
    isPrivate: false,
    collaborators: [{ name: "Curator", color: "#7c3aed" }],
    coverImages: [sampleImages[5], sampleImages[0], sampleImages[4], sampleImages[2]],
    subBoards: ["Prints", "Sculptures", "Photography"],
    canvasItems: [
      { id: "a1", title: "Abstract triptych", image: sampleImages[5], x: 1, y: 1, w: 3, h: 2 },
      { id: "a2", title: "Bronze figure", image: sampleImages[0], x: 5, y: 1, w: 1, h: 2 },
      { id: "a3", title: "Photo series", image: sampleImages[4], x: 2, y: 4, w: 2, h: 1 },
      { id: "a4", title: "Ceramic wall piece", image: sampleImages[2], x: 5, y: 4, w: 2, h: 2 },
    ],
    comments: [
      { id: "c7", user: "Curator", avatar: "C", text: "The triptych would work above the sofa.", time: "3d ago" },
    ],
  },
];

const aiLayoutSuggestions = [
  { name: "Gallery Wall", icon: "grid_view", desc: "Evenly spaced grid arrangement" },
  { name: "Cascading Flow", icon: "waterfall_chart", desc: "Staggered waterfall layout" },
  { name: "Focal Spotlight", icon: "center_focus_strong", desc: "Hero image with supporting items" },
  { name: "Symmetrical", icon: "balance", desc: "Mirror layout around center axis" },
];

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export default function BoardsPage() {
  const [activeBoard, setActiveBoard] = useState<Board | null>(null);
  const [viewMode, setViewMode] = useState<"grid" | "canvas" | "list">("grid");
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showAiModal, setShowAiModal] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [activeSubBoard, setActiveSubBoard] = useState(0);

  // Create modal state
  const [newBoardName, setNewBoardName] = useState("");
  const [newBoardDesc, setNewBoardDesc] = useState("");
  const [newBoardPrivacy, setNewBoardPrivacy] = useState<"public" | "private" | "collaborative">("public");
  const [newBoardPrompt, setNewBoardPrompt] = useState("");
  const [newBoardCollaborators, setNewBoardCollaborators] = useState("");

  const [commentInput, setCommentInput] = useState("");

  const openBoard = (board: Board) => {
    setActiveBoard(board);
    setViewMode("canvas");
    setActiveSubBoard(0);
    setShowComments(false);
  };

  const closeBoard = () => {
    setActiveBoard(null);
    setViewMode("grid");
    setShowComments(false);
  };

  /* ---- Board Grid View ---- */
  const renderBoardGrid = () => (
    <section className="max-w-screen-2xl mx-auto px-8 pt-10 pb-24">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <h1 className="text-4xl font-[var(--font-headline)] text-primary tracking-tight">
            Your Boards
          </h1>
          <p className="text-on-surface-variant mt-2 text-lg">
            {boards.length} boards &middot; {boards.reduce((a, b) => a + b.pinCount, 0)} pins curated
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant/50 text-[20px]">
              search
            </span>
            <input
              type="text"
              placeholder="Search boards..."
              className="pl-11 pr-5 py-2.5 rounded-full bg-surface-container text-on-surface text-sm w-56 focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
            />
          </div>
          <button className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-outline-variant/30 bg-surface-container-lowest text-on-surface-variant text-sm font-semibold hover:border-primary transition-all">
            <span className="material-symbols-outlined text-[18px]">sort</span>
            Sort
          </button>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {boards.map((board) => (
          <button
            key={board.id}
            onClick={() => openBoard(board)}
            className="group text-left bg-surface-container-lowest rounded-2xl overflow-hidden border border-outline-variant/10 hover:border-primary/30 hover:shadow-[0_20px_50px_-15px_rgba(69,22,70,0.15)] transition-all duration-500 hover:-translate-y-1"
          >
            {/* Cover mosaic */}
            <div className="grid grid-cols-2 grid-rows-2 gap-0.5 h-48 bg-surface-container">
              {board.coverImages.map((img, i) => (
                <div key={i} className="relative overflow-hidden">
                  <img
                    src={img}
                    alt=""
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
              ))}
            </div>

            {/* Info */}
            <div className="p-5">
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-on-surface text-lg leading-tight">
                  {board.title}
                </h3>
                {board.isPrivate && (
                  <span className="material-symbols-outlined text-on-surface-variant/50 text-[18px]">
                    lock
                  </span>
                )}
              </div>
              <p className="text-on-surface-variant text-sm mt-1">
                {board.pinCount} pins
              </p>

              {/* Collaborator avatars */}
              {board.collaborators.length > 0 && (
                <div className="flex items-center mt-3 -space-x-2">
                  {board.collaborators.map((collab) => (
                    <div
                      key={collab.name}
                      className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold ring-2 ring-white"
                      style={{ backgroundColor: collab.color }}
                      title={collab.name}
                    >
                      {collab.name[0]}
                    </div>
                  ))}
                  <span className="pl-4 text-xs text-on-surface-variant">
                    {board.collaborators.map((c) => c.name).join(", ")}
                  </span>
                </div>
              )}
            </div>
          </button>
        ))}

        {/* Create new board card */}
        <button
          onClick={() => setShowCreateModal(true)}
          className="group flex flex-col items-center justify-center gap-4 min-h-[280px] rounded-2xl border-2 border-dashed border-outline-variant/30 bg-surface-container-lowest hover:border-primary/50 hover:bg-primary-fixed/10 transition-all duration-300"
        >
          <div className="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center group-hover:bg-primary/10 transition-colors">
            <span className="material-symbols-outlined text-3xl text-on-surface-variant group-hover:text-primary transition-colors">
              add
            </span>
          </div>
          <span className="text-on-surface-variant font-semibold group-hover:text-primary transition-colors">
            Create New Board
          </span>
        </button>
      </div>
    </section>
  );

  /* ---- Canvas View ---- */
  const renderCanvasView = () => {
    if (!activeBoard) return null;
    return (
      <section className="flex flex-col h-[calc(100vh-72px)] overflow-hidden">
        {/* Toolbar */}
        <div className="flex items-center justify-between px-6 py-3 bg-surface-container-lowest border-b border-outline-variant/20">
          <div className="flex items-center gap-4">
            <button
              onClick={closeBoard}
              className="flex items-center gap-1.5 text-on-surface-variant hover:text-primary transition-colors text-sm font-medium"
            >
              <span className="material-symbols-outlined text-[20px]">arrow_back</span>
              All Boards
            </button>
            <div className="w-px h-6 bg-outline-variant/20" />
            <h2 className="text-lg font-bold text-on-surface">{activeBoard.title}</h2>
            {activeBoard.isPrivate && (
              <span className="material-symbols-outlined text-on-surface-variant/50 text-[16px]">lock</span>
            )}
          </div>

          {/* View toggles */}
          <div className="flex items-center gap-1 p-1 bg-surface-container rounded-full">
            {(["grid", "canvas", "list"] as const).map((mode) => (
              <button
                key={mode}
                onClick={() => setViewMode(mode)}
                className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                  viewMode === mode
                    ? "bg-surface-container-lowest text-primary shadow-sm"
                    : "text-on-surface-variant hover:bg-surface-container-high"
                }`}
              >
                <span className="material-symbols-outlined text-[18px]">
                  {mode === "grid" ? "grid_view" : mode === "canvas" ? "dashboard" : "view_list"}
                </span>
                <span className="hidden sm:inline capitalize">{mode}</span>
              </button>
            ))}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowAiModal(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-primary to-secondary text-white text-sm font-semibold shadow-md hover:shadow-lg hover:scale-[1.02] transition-all"
            >
              <span className="material-symbols-outlined text-[18px]">auto_awesome</span>
              AI Variations
            </button>
            <button
              onClick={() => setShowComments(!showComments)}
              className={`relative w-9 h-9 rounded-full flex items-center justify-center transition-colors ${
                showComments ? "bg-primary/10 text-primary" : "text-on-surface-variant hover:bg-surface-container"
              }`}
            >
              <span className="material-symbols-outlined text-[20px]">chat_bubble</span>
              {activeBoard.comments.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-error text-white text-[10px] font-bold flex items-center justify-center">
                  {activeBoard.comments.length}
                </span>
              )}
            </button>
            <button className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container transition-colors">
              <span className="material-symbols-outlined text-[20px]">share</span>
            </button>
            <button className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container transition-colors">
              <span className="material-symbols-outlined text-[20px]">more_horiz</span>
            </button>
          </div>
        </div>

        {/* Collaboration bar */}
        {activeBoard.collaborators.length > 0 && (
          <div className="flex items-center gap-3 px-6 py-2 bg-surface-container/50 border-b border-outline-variant/10 text-sm">
            <span className="text-on-surface-variant/60 font-medium">Online:</span>
            {activeBoard.collaborators.map((collab) => (
              <div key={collab.name} className="flex items-center gap-1.5">
                <div className="relative">
                  <div
                    className="w-6 h-6 rounded-full flex items-center justify-center text-white text-[10px] font-bold"
                    style={{ backgroundColor: collab.color }}
                  >
                    {collab.name[0]}
                  </div>
                  <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-green-400 ring-2 ring-white" />
                </div>
                <span className="text-on-surface-variant font-medium">{collab.name}</span>
                {/* Colored cursor indicator */}
                <span
                  className="material-symbols-outlined text-[14px]"
                  style={{ color: collab.color }}
                >
                  north_west
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Sub-board tabs */}
        <div className="flex items-center gap-1 px-6 py-2 border-b border-outline-variant/10 overflow-x-auto">
          <button
            onClick={() => setActiveSubBoard(0)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
              activeSubBoard === 0
                ? "bg-primary/10 text-primary font-semibold"
                : "text-on-surface-variant hover:bg-surface-container"
            }`}
          >
            All Items
          </button>
          {activeBoard.subBoards.map((sub, i) => (
            <button
              key={sub}
              onClick={() => setActiveSubBoard(i + 1)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                activeSubBoard === i + 1
                  ? "bg-primary/10 text-primary font-semibold"
                  : "text-on-surface-variant hover:bg-surface-container"
              }`}
            >
              {sub}
            </button>
          ))}
          <button className="px-3 py-1.5 rounded-full text-on-surface-variant/50 hover:bg-surface-container transition-colors">
            <span className="material-symbols-outlined text-[18px]">add</span>
          </button>
        </div>

        {/* Main content area */}
        <div className="flex flex-1 overflow-hidden">
          {/* Canvas / Grid / List */}
          <div className="flex-1 overflow-auto p-6 bg-surface-container/30">
            {viewMode === "canvas" && (
              <div
                className="relative w-full min-h-[600px]"
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(8, 1fr)",
                  gridTemplateRows: "repeat(6, 100px)",
                  gap: "12px",
                }}
              >
                {activeBoard.canvasItems.map((item) => (
                  <div
                    key={item.id}
                    className="group relative rounded-xl overflow-hidden bg-surface-container-lowest shadow-md hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 cursor-move"
                    style={{
                      gridColumn: `${item.x} / span ${item.w}`,
                      gridRow: `${item.y} / span ${item.h}`,
                    }}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="absolute bottom-0 left-0 right-0 p-3">
                        <p className="text-white font-semibold text-sm">{item.title}</p>
                        {item.note && (
                          <p className="text-white/70 text-xs mt-0.5 flex items-center gap-1">
                            <span className="material-symbols-outlined text-[12px]">sticky_note_2</span>
                            {item.note}
                          </p>
                        )}
                      </div>
                      <div className="absolute top-2 right-2 flex gap-1">
                        <button className="w-7 h-7 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors">
                          <span className="material-symbols-outlined text-[14px]">open_with</span>
                        </button>
                        <button className="w-7 h-7 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-on-surface-variant hover:text-error transition-colors">
                          <span className="material-symbols-outlined text-[14px]">close</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Add item placeholder */}
                <div
                  className="flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-outline-variant/20 text-on-surface-variant/40 hover:border-primary/40 hover:text-primary/60 transition-colors cursor-pointer"
                  style={{ gridColumn: "7 / span 2", gridRow: "5 / span 2" }}
                >
                  <span className="material-symbols-outlined text-2xl">add_photo_alternate</span>
                  <span className="text-xs font-medium">Add Pin</span>
                </div>
              </div>
            )}

            {viewMode === "grid" && (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {activeBoard.canvasItems.map((item) => (
                  <div
                    key={item.id}
                    className="group relative rounded-xl overflow-hidden bg-surface-container-lowest shadow-sm hover:shadow-lg transition-all duration-300"
                  >
                    <div className="aspect-square overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-3">
                      <p className="font-semibold text-on-surface text-sm">{item.title}</p>
                      {item.note && (
                        <p className="text-on-surface-variant text-xs mt-1 flex items-center gap-1">
                          <span className="material-symbols-outlined text-[12px]">sticky_note_2</span>
                          {item.note}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {viewMode === "list" && (
              <div className="flex flex-col gap-2">
                {activeBoard.canvasItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-4 p-3 rounded-xl bg-surface-container-lowest hover:shadow-md transition-all"
                  >
                    <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                      <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-on-surface">{item.title}</p>
                      {item.note && (
                        <p className="text-on-surface-variant text-sm mt-0.5">{item.note}</p>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="w-8 h-8 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container transition-colors">
                        <span className="material-symbols-outlined text-[18px]">edit</span>
                      </button>
                      <button className="w-8 h-8 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container transition-colors">
                        <span className="material-symbols-outlined text-[18px]">more_vert</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Comment sidebar */}
          <div
            className={`border-l border-outline-variant/20 bg-surface-container-lowest flex flex-col transition-all duration-300 overflow-hidden ${
              showComments ? "w-80" : "w-0"
            }`}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-outline-variant/10 min-w-[320px]">
              <h3 className="font-bold text-on-surface">Comments</h3>
              <button
                onClick={() => setShowComments(false)}
                className="w-7 h-7 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-4 min-w-[320px]">
              {activeBoard.comments.map((comment) => (
                <div key={comment.id} className="flex gap-3">
                  <div
                    className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-white text-xs font-bold ${
                      comment.user === "You" ? "bg-primary" : "bg-secondary"
                    }`}
                  >
                    {comment.avatar}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-on-surface text-sm">{comment.user}</span>
                      <span className="text-on-surface-variant/50 text-xs">{comment.time}</span>
                    </div>
                    <p className="text-on-surface-variant text-sm mt-1">{comment.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t border-outline-variant/10 p-4 min-w-[320px]">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Add a comment..."
                  value={commentInput}
                  onChange={(e) => setCommentInput(e.target.value)}
                  className="flex-1 px-4 py-2 rounded-full bg-surface-container text-on-surface text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
                <button className="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center hover:bg-primary/90 transition-colors">
                  <span className="material-symbols-outlined text-[18px]">send</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  };

  /* ---- Create Board Modal ---- */
  const renderCreateModal = () => {
    if (!showCreateModal) return null;
    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center">
        <div
          className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          onClick={() => setShowCreateModal(false)}
        />
        <div className="relative bg-surface-container-lowest rounded-3xl shadow-2xl w-full max-w-lg mx-4 overflow-hidden animate-in">
          {/* Header */}
          <div className="flex items-center justify-between px-8 pt-8 pb-4">
            <h2 className="text-2xl font-[var(--font-headline)] text-primary">
              Create Board
            </h2>
            <button
              onClick={() => setShowCreateModal(false)}
              className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container transition-colors"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>

          <div className="px-8 pb-8 space-y-5">
            {/* Cover image area */}
            <div className="w-full h-36 rounded-2xl bg-surface-container border-2 border-dashed border-outline-variant/30 flex flex-col items-center justify-center gap-2 cursor-pointer hover:border-primary/40 transition-colors">
              <span className="material-symbols-outlined text-3xl text-on-surface-variant/40">
                add_photo_alternate
              </span>
              <span className="text-sm text-on-surface-variant/50 font-medium">
                Add cover image
              </span>
            </div>

            {/* Name */}
            <div>
              <label className="block text-sm font-semibold text-on-surface mb-1.5">Board Name</label>
              <input
                type="text"
                placeholder='e.g., "Summer Patio Refresh"'
                value={newBoardName}
                onChange={(e) => setNewBoardName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-surface-container text-on-surface text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-semibold text-on-surface mb-1.5">Description</label>
              <textarea
                placeholder="What is this board about?"
                value={newBoardDesc}
                onChange={(e) => setNewBoardDesc(e.target.value)}
                rows={2}
                className="w-full px-4 py-3 rounded-xl bg-surface-container text-on-surface text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all resize-none"
              />
            </div>

            {/* Privacy toggle */}
            <div>
              <label className="block text-sm font-semibold text-on-surface mb-2">Privacy</label>
              <div className="flex gap-2">
                {(["public", "private", "collaborative"] as const).map((opt) => (
                  <button
                    key={opt}
                    onClick={() => setNewBoardPrivacy(opt)}
                    className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                      newBoardPrivacy === opt
                        ? "bg-primary text-white shadow-md"
                        : "bg-surface-container text-on-surface-variant hover:bg-surface-container-high"
                    }`}
                  >
                    <span className="material-symbols-outlined text-[16px]">
                      {opt === "public" ? "public" : opt === "private" ? "lock" : "group"}
                    </span>
                    <span className="capitalize">{opt}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Invite collaborators */}
            <div>
              <label className="block text-sm font-semibold text-on-surface mb-1.5">
                Invite Collaborators
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Enter email addresses..."
                  value={newBoardCollaborators}
                  onChange={(e) => setNewBoardCollaborators(e.target.value)}
                  className="flex-1 px-4 py-3 rounded-xl bg-surface-container text-on-surface text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
                />
                <button className="w-10 h-10 rounded-xl bg-surface-container flex items-center justify-center text-on-surface-variant hover:bg-surface-container-high transition-colors">
                  <span className="material-symbols-outlined text-[20px]">person_add</span>
                </button>
              </div>
            </div>

            {/* AI Assist */}
            <div className="p-4 rounded-2xl bg-gradient-to-br from-primary-fixed/30 to-secondary-container/30 border border-primary/10">
              <div className="flex items-center gap-2 mb-2">
                <span className="material-symbols-outlined text-primary text-[20px]">auto_awesome</span>
                <span className="text-sm font-bold text-primary">AI Assist: Generate from Prompt</span>
              </div>
              <input
                type="text"
                placeholder='e.g., "Scandinavian minimalist living room with warm tones"'
                value={newBoardPrompt}
                onChange={(e) => setNewBoardPrompt(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-white/80 text-on-surface text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
              />
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setShowCreateModal(false)}
                className="px-6 py-2.5 rounded-full text-on-surface-variant font-semibold text-sm hover:bg-surface-container transition-colors"
              >
                Cancel
              </button>
              <button className="px-8 py-2.5 rounded-full bg-gradient-to-r from-primary to-secondary text-white font-bold text-sm shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all">
                Create Board
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  /* ---- AI Layout Modal ---- */
  const renderAiModal = () => {
    if (!showAiModal) return null;
    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center">
        <div
          className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          onClick={() => setShowAiModal(false)}
        />
        <div className="relative bg-surface-container-lowest rounded-3xl shadow-2xl w-full max-w-md mx-4 overflow-hidden">
          <div className="px-8 pt-8 pb-2">
            <div className="flex items-center gap-2 mb-1">
              <span className="material-symbols-outlined text-primary">auto_awesome</span>
              <h2 className="text-xl font-[var(--font-headline)] text-primary">
                AI Layout Suggestions
              </h2>
            </div>
            <p className="text-on-surface-variant text-sm">
              Choose a layout style and we&apos;ll rearrange your pins automatically.
            </p>
          </div>

          <div className="px-8 py-6 space-y-3">
            {aiLayoutSuggestions.map((layout) => (
              <button
                key={layout.name}
                className="w-full flex items-center gap-4 p-4 rounded-2xl bg-surface-container hover:bg-primary-fixed/20 hover:ring-1 hover:ring-primary/20 transition-all text-left group"
              >
                <div className="w-12 h-12 rounded-xl bg-primary-fixed/30 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                  <span className="material-symbols-outlined text-primary text-[24px]">
                    {layout.icon}
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-on-surface">{layout.name}</p>
                  <p className="text-on-surface-variant text-sm">{layout.desc}</p>
                </div>
                <span className="material-symbols-outlined text-on-surface-variant/30 ml-auto text-[20px] group-hover:text-primary transition-colors">
                  arrow_forward
                </span>
              </button>
            ))}
          </div>

          <div className="px-8 pb-8">
            <div className="p-4 rounded-2xl bg-surface-container">
              <label className="block text-sm font-semibold text-on-surface mb-2">
                Or describe your layout
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder='e.g., "Hero image top-left with supporting grid"'
                  className="flex-1 px-4 py-2.5 rounded-xl bg-surface-container-lowest text-on-surface text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
                <button className="px-5 py-2.5 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-primary/90 transition-colors">
                  Apply
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  /* ---- Main Render ---- */
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-surface">
        {activeBoard ? renderCanvasView() : renderBoardGrid()}
      </main>

      {!activeBoard && (
        <>
          {/* FAB */}
          <button
            onClick={() => setShowCreateModal(true)}
            className="fixed bottom-8 right-8 md:bottom-12 md:right-12 w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary text-white shadow-xl flex items-center justify-center hover:scale-110 transition-transform z-40"
          >
            <span className="material-symbols-outlined text-3xl">add</span>
          </button>
          <Footer />
        </>
      )}

      <MobileNav />

      {/* Modals */}
      {renderCreateModal()}
      {renderAiModal()}
    </>
  );
}
