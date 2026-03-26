"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileNav from "@/components/MobileNav";
import Link from "next/link";

/* ------------------------------------------------------------------ */
/*  Sample Data                                                       */
/* ------------------------------------------------------------------ */

const project = {
  title: "Modern Kitchen Renovation",
  progress: 35,
  started: "Jan 12, 2026",
  estimatedCompletion: "Jun 20, 2026",
  coverImage:
    "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&q=80",
};

const moodboardPins = [
  { id: 1, src: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=300&q=80", alt: "White kitchen island" },
  { id: 2, src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=300&q=80", alt: "Marble countertop" },
  { id: 3, src: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=300&q=80", alt: "Pendant lights" },
  { id: 4, src: "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?w=300&q=80", alt: "Open shelving" },
  { id: 5, src: "https://images.unsplash.com/photo-1583845112203-29329902332e?w=300&q=80", alt: "Subway tile backsplash" },
  { id: 6, src: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?w=300&q=80", alt: "Brass hardware" },
  { id: 7, src: "https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=300&q=80", alt: "Farmhouse sink" },
  { id: 8, src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=300&q=80", alt: "Herringbone floor" },
];

const decisions = [
  { id: 1, label: "Cabinet style: Shaker white", checked: true },
  { id: 2, label: "Countertop material: Calacatta quartz", checked: true },
  { id: 3, label: "Backsplash: 3x6 white subway tile, herringbone pattern", checked: true },
  { id: 4, label: "Hardware finish: Brushed brass", checked: false },
  { id: 5, label: "Flooring: White oak herringbone", checked: false },
  { id: 6, label: "Appliance brand: Bosch 800 series", checked: false },
  { id: 7, label: "Lighting: 3 brass pendant lights over island", checked: false },
  { id: 8, label: "Sink style: Farmhouse apron-front", checked: false },
];

type ShoppingStatus = "Purchased" | "Pending" | "Wishlist";

interface ShoppingItem {
  id: number;
  name: string;
  image: string;
  source: string;
  price: number;
  quantity: number;
  status: ShoppingStatus;
}

const shoppingList: ShoppingItem[] = [
  { id: 1, name: "Shaker Cabinet Set (12pc)", image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=100&q=80", source: "IKEA", price: 3200, quantity: 1, status: "Purchased" },
  { id: 2, name: "Calacatta Quartz Slab", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=100&q=80", source: "Home Depot", price: 1800, quantity: 1, status: "Pending" },
  { id: 3, name: "Subway Tile (case of 80)", image: "https://images.unsplash.com/photo-1583845112203-29329902332e?w=100&q=80", source: "Floor & Decor", price: 145, quantity: 3, status: "Pending" },
  { id: 4, name: "Brass Cabinet Pulls (25pk)", image: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?w=100&q=80", source: "Amazon", price: 89, quantity: 1, status: "Wishlist" },
  { id: 5, name: "Bosch Dishwasher 800", image: "https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=100&q=80", source: "Best Buy", price: 1249, quantity: 1, status: "Wishlist" },
  { id: 6, name: "Farmhouse Sink (33\")", image: "https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=100&q=80", source: "Wayfair", price: 649, quantity: 1, status: "Purchased" },
  { id: 7, name: "Pendant Light Fixture", image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=100&q=80", source: "West Elm", price: 189, quantity: 3, status: "Pending" },
  { id: 8, name: "White Oak Flooring (bundle)", image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=100&q=80", source: "Lumber Liquidators", price: 420, quantity: 4, status: "Wishlist" },
];

const budgetCategories = [
  { name: "Furniture", allocated: 4200, spent: 3200, color: "bg-secondary" },
  { name: "Appliances", allocated: 3800, spent: 4100, color: "bg-[#e67e22]" },
  { name: "Labor", allocated: 5500, spent: 2200, color: "bg-[#2ecc71]" },
  { name: "Materials", allocated: 2100, spent: 1780, color: "bg-[#3498db]" },
  { name: "Decor", allocated: 900, spent: 378, color: "bg-[#9b59b6]" },
];

type MilestoneStatus = "completed" | "in-progress" | "upcoming";

interface Milestone {
  id: number;
  title: string;
  date: string;
  status: MilestoneStatus;
  description: string;
  pinImage?: string;
}

const milestones: Milestone[] = [
  { id: 1, title: "Demo Complete", date: "Feb 5, 2026", status: "completed", description: "Existing cabinets, countertops, and flooring removed. Walls prepped for new layout.", pinImage: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=100&q=80" },
  { id: 2, title: "Plumbing Rough-in", date: "Feb 22, 2026", status: "completed", description: "New plumbing lines for relocated sink and dishwasher installed and inspected.", pinImage: "https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=100&q=80" },
  { id: 3, title: "Cabinets Installed", date: "Mar 28, 2026", status: "in-progress", description: "Shaker-style cabinets being fitted. Upper and lower installation in progress." },
  { id: 4, title: "Countertops", date: "Apr 15, 2026", status: "upcoming", description: "Calacatta quartz slabs templated and fabricated. Scheduled for installation.", pinImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=100&q=80" },
  { id: 5, title: "Final Touches", date: "Jun 1, 2026", status: "upcoming", description: "Hardware, lighting, backsplash tile, and final paint. Styling and completion." },
];

interface Contractor {
  id: number;
  name: string;
  specialty: string;
  rating: number;
  reviews: number;
  availability: string;
  avatar: string;
  hourlyRate: string;
}

const contractors: Contractor[] = [
  { id: 1, name: "Rivera & Sons Construction", specialty: "Kitchen Remodeling", rating: 4.9, reviews: 127, availability: "Available now", avatar: "R", hourlyRate: "$75-95/hr" },
  { id: 2, name: "Apex Plumbing Co.", specialty: "Plumbing & Gas", rating: 4.8, reviews: 89, availability: "Available Apr 1", avatar: "A", hourlyRate: "$85-110/hr" },
  { id: 3, name: "Stone & Surface Pros", specialty: "Countertop Installation", rating: 4.7, reviews: 64, availability: "Available now", avatar: "S", hourlyRate: "$90-120/hr" },
  { id: 4, name: "Bright Spark Electric", specialty: "Electrical & Lighting", rating: 4.9, reviews: 203, availability: "Available Mar 30", avatar: "B", hourlyRate: "$70-90/hr" },
  { id: 5, name: "TileWorks Studio", specialty: "Tile & Backsplash", rating: 4.6, reviews: 52, availability: "Available Apr 10", avatar: "T", hourlyRate: "$60-80/hr" },
];

/* ------------------------------------------------------------------ */
/*  Tabs                                                              */
/* ------------------------------------------------------------------ */

const tabs = ["Overview", "Shopping List", "Budget", "Timeline", "Contractors"] as const;
type Tab = (typeof tabs)[number];

/* ------------------------------------------------------------------ */
/*  Page Component                                                    */
/* ------------------------------------------------------------------ */

export default function ProjectPage() {
  const [activeTab, setActiveTab] = useState<Tab>("Overview");
  const [checklist, setChecklist] = useState(decisions);

  const toggleDecision = (id: number) => {
    setChecklist((prev) =>
      prev.map((d) => (d.id === id ? { ...d, checked: !d.checked } : d))
    );
  };

  const totalBudget = budgetCategories.reduce((s, c) => s + c.allocated, 0);
  const totalSpent = budgetCategories.reduce((s, c) => s + c.spent, 0);
  const shoppingTotal = shoppingList.reduce((s, i) => s + i.price * i.quantity, 0);

  /* ---- status helpers ---- */
  const statusBadge = (status: ShoppingStatus) => {
    const map: Record<ShoppingStatus, string> = {
      Purchased: "bg-[#2ecc71]/15 text-[#27ae60]",
      Pending: "bg-[#f39c12]/15 text-[#e67e22]",
      Wishlist: "bg-secondary/15 text-secondary",
    };
    return map[status];
  };

  const milestoneDot = (status: MilestoneStatus) => {
    const map: Record<MilestoneStatus, string> = {
      completed: "bg-[#2ecc71]",
      "in-progress": "bg-secondary",
      upcoming: "bg-surface-container-high",
    };
    return map[status];
  };

  const milestoneLabel = (status: MilestoneStatus) => {
    const map: Record<MilestoneStatus, { text: string; cls: string }> = {
      completed: { text: "Completed", cls: "text-[#27ae60]" },
      "in-progress": { text: "In Progress", cls: "text-secondary" },
      upcoming: { text: "Upcoming", cls: "text-on-surface-variant" },
    };
    return map[status];
  };

  /* ================================================================ */
  /*  RENDER                                                          */
  /* ================================================================ */

  return (
    <div className="min-h-screen bg-surface text-on-surface">
      <Navbar />

      {/* ---- Cover Image ---- */}
      <div className="relative h-64 md:h-80 w-full overflow-hidden">
        <img
          src={project.coverImage}
          alt={project.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#451646]/80 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
          <Link
            href="/boards"
            className="inline-flex items-center gap-1 text-white/70 hover:text-white text-sm mb-3 transition-colors"
          >
            <span className="material-symbols-outlined text-[18px]">arrow_back</span>
            Back to boards
          </Link>
          <h1 className="font-[var(--font-headline)] text-3xl md:text-4xl text-white editorial-shadow">
            {project.title}
          </h1>

          {/* progress bar */}
          <div className="mt-4 max-w-md">
            <div className="flex items-center justify-between text-white/80 text-sm mb-1">
              <span>{project.progress}% complete</span>
              <span>Started {project.started}</span>
            </div>
            <div className="h-2 rounded-full bg-white/20 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-secondary to-[#e67e22] transition-all duration-700"
                style={{ width: `${project.progress}%` }}
              />
            </div>
            <p className="text-white/60 text-xs mt-1">
              Est. completion: {project.estimatedCompletion}
            </p>
          </div>
        </div>
      </div>

      {/* ---- Tab Navigation ---- */}
      <div className="sticky top-0 z-30 bg-surface/90 backdrop-blur-md border-b border-primary/10">
        <div className="max-w-6xl mx-auto px-4">
          <nav className="flex gap-1 overflow-x-auto scrollbar-hide -mb-px">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`whitespace-nowrap px-4 py-3.5 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === tab
                    ? "border-secondary text-secondary"
                    : "border-transparent text-on-surface-variant hover:text-on-surface hover:border-primary/20"
                }`}
              >
                {tab}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* ---- Tab Content ---- */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* ============================================================ */}
        {/*  OVERVIEW                                                    */}
        {/* ============================================================ */}
        {activeTab === "Overview" && (
          <div className="space-y-10">
            {/* Mood Board Strip */}
            <section>
              <h2 className="font-[var(--font-headline)] text-xl text-primary mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary">palette</span>
                Inspiration Board
              </h2>
              <div className="flex gap-3 overflow-x-auto pb-3 scrollbar-hide">
                {moodboardPins.map((pin) => (
                  <div
                    key={pin.id}
                    className="flex-shrink-0 w-40 h-40 rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer"
                  >
                    <img src={pin.src} alt={pin.alt} className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            </section>

            {/* AI Summary */}
            <section className="glass-card p-6 rounded-3xl">
              <h2 className="font-[var(--font-headline)] text-xl text-primary mb-3 flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary">auto_awesome</span>
                AI Project Summary
              </h2>
              <p className="text-on-surface-variant leading-relaxed">
                Your <strong>Modern Kitchen Renovation</strong> is taking shape with a clean, contemporary aesthetic
                anchored by <em>Shaker-style white cabinetry</em> and <em>Calacatta quartz countertops</em>. The
                design pairs warm brass hardware with white oak herringbone flooring for a look that balances
                timeless elegance with modern function. Demo and plumbing are complete &mdash; cabinet installation
                is currently underway. Key remaining decisions include finalizing your hardware finish and appliance
                package. You&apos;re tracking well on budget with the exception of appliances, which are running
                slightly over allocation.
              </p>
            </section>

            {/* Key Decisions Checklist */}
            <section>
              <h2 className="font-[var(--font-headline)] text-xl text-primary mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary">checklist</span>
                Key Decisions
              </h2>
              <div className="grid gap-2">
                {checklist.map((item) => (
                  <label
                    key={item.id}
                    className="flex items-center gap-3 p-3 rounded-2xl bg-surface-container-low hover:bg-surface-container transition-colors cursor-pointer group"
                  >
                    <div
                      onClick={(e) => {
                        e.preventDefault();
                        toggleDecision(item.id);
                      }}
                      className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all ${
                        item.checked
                          ? "bg-secondary border-secondary"
                          : "border-on-surface-variant/40 group-hover:border-secondary"
                      }`}
                    >
                      {item.checked && (
                        <span className="material-symbols-outlined text-white text-[16px]">check</span>
                      )}
                    </div>
                    <span className={item.checked ? "line-through text-on-surface-variant" : "text-on-surface"}>
                      {item.label}
                    </span>
                  </label>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* ============================================================ */}
        {/*  SHOPPING LIST                                               */}
        {/* ============================================================ */}
        {activeTab === "Shopping List" && (
          <div className="space-y-6">
            {/* Actions row */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="font-[var(--font-headline)] text-xl text-primary flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary">shopping_cart</span>
                Shopping List
                <span className="text-sm font-normal text-on-surface-variant ml-2">
                  {shoppingList.length} items
                </span>
              </h2>
              <div className="flex gap-2">
                <button className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-secondary-container text-secondary text-sm font-medium hover:brightness-95 transition-all">
                  <span className="material-symbols-outlined text-[18px]">auto_fix_high</span>
                  Auto-find alternatives
                </button>
                <button className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-container text-on-surface-variant text-sm font-medium hover:bg-surface-container-high transition-all">
                  <span className="material-symbols-outlined text-[18px]">share</span>
                  Share list
                </button>
              </div>
            </div>

            {/* Items */}
            <div className="grid gap-3">
              {shoppingList.map((item) => (
                <div
                  key={item.id}
                  className="glass-card flex items-center gap-4 p-4 rounded-2xl hover:shadow-lg transition-shadow"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-14 h-14 rounded-xl object-cover flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-on-surface truncate">{item.name}</h3>
                    <p className="text-sm text-on-surface-variant">{item.source}</p>
                  </div>
                  <div className="text-right flex-shrink-0 hidden sm:block">
                    <p className="font-medium text-on-surface">
                      ${(item.price * item.quantity).toLocaleString()}
                    </p>
                    <p className="text-xs text-on-surface-variant">
                      ${item.price.toLocaleString()} x {item.quantity}
                    </p>
                  </div>
                  <span
                    className={`text-xs font-medium px-3 py-1 rounded-full flex-shrink-0 ${statusBadge(item.status)}`}
                  >
                    {item.status}
                  </span>
                </div>
              ))}
            </div>

            {/* Total */}
            <div className="glass-card p-5 rounded-2xl flex items-center justify-between">
              <span className="font-[var(--font-headline)] text-lg text-primary">Running Total</span>
              <span className="font-[var(--font-headline)] text-2xl text-secondary">
                ${shoppingTotal.toLocaleString()}
              </span>
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/*  BUDGET                                                      */}
        {/* ============================================================ */}
        {activeTab === "Budget" && (
          <div className="space-y-8">
            <h2 className="font-[var(--font-headline)] text-xl text-primary flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary">account_balance_wallet</span>
              Budget Overview
            </h2>

            {/* Stacked bar */}
            <div className="glass-card p-6 rounded-3xl space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-on-surface-variant">
                  Total Budget: <strong className="text-on-surface">${totalBudget.toLocaleString()}</strong>
                </span>
                <span className="text-on-surface-variant">
                  Spent: <strong className="text-on-surface">${totalSpent.toLocaleString()}</strong>
                </span>
              </div>
              <div className="h-8 rounded-full bg-surface-container overflow-hidden flex">
                {budgetCategories.map((cat) => (
                  <div
                    key={cat.name}
                    className={`${cat.color} h-full transition-all duration-500 first:rounded-l-full last:rounded-r-full`}
                    style={{ width: `${(cat.spent / totalBudget) * 100}%` }}
                    title={`${cat.name}: $${cat.spent.toLocaleString()}`}
                  />
                ))}
              </div>
              {/* Legend */}
              <div className="flex flex-wrap gap-4 pt-2">
                {budgetCategories.map((cat) => (
                  <div key={cat.name} className="flex items-center gap-2 text-sm">
                    <span className={`w-3 h-3 rounded-full ${cat.color}`} />
                    <span className="text-on-surface-variant">{cat.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Category breakdown cards */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {budgetCategories.map((cat) => {
                const pct = Math.round((cat.spent / cat.allocated) * 100);
                const over = cat.spent > cat.allocated;
                return (
                  <div key={cat.name} className="glass-card p-5 rounded-2xl space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="font-medium text-on-surface">{cat.name}</h3>
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${over ? "bg-[#e74c3c]/15 text-[#e74c3c]" : "bg-[#2ecc71]/15 text-[#27ae60]"}`}>
                        {pct}%
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-surface-container overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${over ? "bg-[#e74c3c]" : cat.color}`}
                        style={{ width: `${Math.min(pct, 100)}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-sm text-on-surface-variant">
                      <span>${cat.spent.toLocaleString()} spent</span>
                      <span>${cat.allocated.toLocaleString()} allocated</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Budget alerts */}
            <div className="space-y-3">
              <h3 className="font-[var(--font-headline)] text-lg text-primary flex items-center gap-2">
                <span className="material-symbols-outlined text-[#e74c3c]">warning</span>
                Budget Alerts
              </h3>
              {budgetCategories
                .filter((c) => c.spent > c.allocated)
                .map((cat) => (
                  <div
                    key={cat.name}
                    className="flex items-center gap-3 p-4 rounded-2xl bg-[#e74c3c]/8 border border-[#e74c3c]/20"
                  >
                    <span className="material-symbols-outlined text-[#e74c3c]">error</span>
                    <p className="text-on-surface text-sm">
                      <strong>{cat.name}</strong> is over budget by{" "}
                      <strong className="text-[#e74c3c]">
                        ${(cat.spent - cat.allocated).toLocaleString()}
                      </strong>
                      . Consider reviewing your appliance selections or reallocating from other categories.
                    </p>
                  </div>
                ))}
              {budgetCategories.filter((c) => c.spent > c.allocated).length === 0 && (
                <p className="text-on-surface-variant text-sm">All categories are within budget.</p>
              )}
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/*  TIMELINE                                                    */}
        {/* ============================================================ */}
        {activeTab === "Timeline" && (
          <div className="space-y-6">
            <h2 className="font-[var(--font-headline)] text-xl text-primary flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary">timeline</span>
              Project Timeline
            </h2>

            <div className="relative ml-4 border-l-2 border-primary/15 pl-8 space-y-10">
              {milestones.map((ms) => {
                const label = milestoneLabel(ms.status);
                return (
                  <div key={ms.id} className="relative">
                    {/* Dot */}
                    <div
                      className={`absolute -left-[41px] top-1 w-4 h-4 rounded-full border-[3px] border-surface ${milestoneDot(ms.status)} ${
                        ms.status === "in-progress" ? "ring-4 ring-secondary/20" : ""
                      }`}
                    />
                    <div className="glass-card p-5 rounded-2xl space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-[var(--font-headline)] text-lg text-on-surface">{ms.title}</h3>
                        <span className={`text-xs font-semibold ${label.cls}`}>{label.text}</span>
                      </div>
                      <p className="text-sm text-on-surface-variant flex items-center gap-1">
                        <span className="material-symbols-outlined text-[16px]">calendar_today</span>
                        {ms.date}
                      </p>
                      <p className="text-sm text-on-surface-variant leading-relaxed">{ms.description}</p>
                      {ms.pinImage && (
                        <div className="pt-2">
                          <img
                            src={ms.pinImage}
                            alt={ms.title}
                            className="w-16 h-16 rounded-xl object-cover border-2 border-surface-container"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/*  CONTRACTORS                                                 */}
        {/* ============================================================ */}
        {activeTab === "Contractors" && (
          <div className="space-y-6">
            <h2 className="font-[var(--font-headline)] text-xl text-primary flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary">engineering</span>
              Recommended Contractors
            </h2>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {contractors.map((c) => (
                <div key={c.id} className="glass-card rounded-3xl p-6 flex flex-col gap-4 hover:shadow-xl transition-shadow">
                  {/* Avatar + name */}
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-secondary-container text-secondary flex items-center justify-center font-[var(--font-headline)] text-lg">
                      {c.avatar}
                    </div>
                    <div>
                      <h3 className="font-medium text-on-surface leading-tight">{c.name}</h3>
                      <p className="text-xs text-on-surface-variant">{c.specialty}</p>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="flex items-center gap-4 text-sm">
                    <span className="flex items-center gap-1 text-[#f39c12]">
                      <span className="material-symbols-outlined text-[18px]">star</span>
                      {c.rating}
                    </span>
                    <span className="text-on-surface-variant">{c.reviews} reviews</span>
                  </div>

                  <div className="text-sm text-on-surface-variant space-y-1">
                    <p className="flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[16px]">schedule</span>
                      {c.availability}
                    </p>
                    <p className="flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[16px]">payments</span>
                      {c.hourlyRate}
                    </p>
                  </div>

                  <button className="gradient-button mt-auto w-full py-2.5 rounded-full text-sm font-medium text-white">
                    Request Quote
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      <Footer />
      <MobileNav />
    </div>
  );
}
