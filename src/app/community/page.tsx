"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileNav from "@/components/MobileNav";
import Link from "next/link";

/* ───────────── sample data ───────────── */

const feedPosts = [
  {
    id: 1,
    user: { name: "Clara Montes", handle: "@claramontes", avatar: "C" },
    timestamp: "2 h ago",
    text: "Just finished styling this little corner of my studio — obsessed with how the natural light plays off the ceramics. What do you think?",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDr5ZPB30WU0740zD6Lxd6CnNuDADt6pEZSLo0DaS8OUK5TSZjjEcuuoUm9De_v7wj33yAs5165G3sL-ed2PenHNAIQt3X1Pgw9SpaztqDOCNWllJHMNkOOWfW7cEsie8kOOFKmZP3JiyYvPhfJhoqHGSQ0W3tQRV-aBIrNSdlmUa9LHrop7FNWhJPOlLGbEVcNaN_JHp8AbdMUAF-d1DGTYgCGXrc2XDnwIFppmVUJACkzkwClOO-NqUb0yoMEQGcZ5sx4Lw9IKF4",
    likes: 284,
    comments: [
      { user: "Studio Form", text: "The vessel on the right is stunning — is that from your new collection?" },
      { user: "Handcrafted Stories", text: "That natural light is everything!" },
    ],
    shares: 42,
    saves: 118,
  },
  {
    id: 2,
    user: { name: "Artisan Collective", handle: "@artisancollective", avatar: "A" },
    timestamp: "5 h ago",
    text: "We're launching our spring collection next week. Here's a sneak peek at the hand-thrown stoneware series — each piece takes 3 days to finish. #HandmadeJewelry #MinimalistLiving",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA1izcGJwkOiR-NKqGdu7M2IpSzk57ok1Mii5TL8j_-H2E8IjzyUpTPNJ4QykNoZkM3KD-vJwjWGIidIU64sWo1DvEtM8PMWm3XpQAaooDiX9K3yUC_0oO_YlZ0_Ph9Zh36RkyMbeS-wnhipOKFUtdkv7igTVVbhFuiVZEonaydencKhR2atxN2I7OtC6AdVC0E8aIAE6F1HzoV38YPUupn8Yfgw78lEoSYXJo0HXAP64CBSgXo3ZdkzWHsXy38FOf6A-17aLO1-VI",
    likes: 512,
    comments: [
      { user: "Clara Montes", text: "These are breathtaking! Will they be available internationally?" },
    ],
    shares: 89,
    saves: 247,
  },
  {
    id: 3,
    user: { name: "Creative Hub", handle: "@creativehub", avatar: "H" },
    timestamp: "8 h ago",
    text: "Minimalist kitchen inspo for your weekend mood board. Less clutter, more calm. #KitchenRenovation2024",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDnCDzBJilpT3QbLdh5XujHe6DsjytXa8fNXxdDDbj-sYgZJjhr9zEHMnfVfVkUVHJmpmQog0avn_61bJdPy3GenBHbMmwilXFiCO1A_NkVGf3azD5tFLtkM3r4t1fCnUGn91Ruc4ahgzPohnRhF9yYz11StY97O45JCfXX3vZ9fwd0Ep1hVgf3InISxDo428T3gJcaEXjSzyb-Mqk0xFjUhN--V9LfPEabRt760VK6HvYpTW2ZswaM3cWG9a6Gstn1deAO39Tzqpw",
    likes: 198,
    comments: [
      { user: "Vogue Digital", text: "That floating shelf is perfection." },
      { user: "Artisan Collective", text: "Where did you source the hardware?" },
      { user: "Creative Hub", text: "@artisancollective — it's from a small maker in Portland, I'll DM you the link!" },
    ],
    shares: 31,
    saves: 95,
  },
  {
    id: 4,
    user: { name: "Vogue Digital", handle: "@voguedigital", avatar: "V" },
    timestamp: "12 h ago",
    text: "Texture studies — velvet against raw concrete. Playing with contrast in our latest editorial shoot.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCUgI0k6j4a6IcZw1ujcfPQ5bzH67mwWERbEkwx_odlZK9uqOJFESIGZDTi4rStWRUgHpNZKRP6GNM4eiqO0JQq2H31i6oW0kxp6HuEGZU_72GygTAj8sJDKRIllH2AxIjzFHX1M9TKzQW1cPupzJ-U0cLQhN0imHUvEeqbHtmq9tKr5ZGqYi3tD1waZHSIeo2MSFO-ivXMGTP9_eNJKcYJbnOTJg_ct-03_R-mcUvuVbWlZQPMjfWDlED5IWbgA9HBL_dZQFz-KNU",
    likes: 743,
    comments: [],
    shares: 156,
    saves: 401,
  },
];

const trendingTopics = [
  { tag: "#KitchenRenovation2024", posts: "12.4k posts" },
  { tag: "#MinimalistLiving", posts: "8.9k posts" },
  { tag: "#HandmadeJewelry", posts: "6.2k posts" },
  { tag: "#VintageFinds", posts: "5.1k posts" },
  { tag: "#StudioTour", posts: "3.7k posts" },
];

const spotlightCreators = [
  { name: "Clara Montes", specialty: "Ceramics & Interiors", avatar: "C", followers: "24.1k" },
  { name: "Studio Form", specialty: "Sculptural Furniture", avatar: "S", followers: "18.7k" },
  { name: "Handcrafted Stories", specialty: "Woodworking", avatar: "H", followers: "31.2k" },
  { name: "Vogue Digital", specialty: "Fashion & Textiles", avatar: "V", followers: "52.8k" },
];

const boardInvites = [
  { from: "Clara Montes", board: "Spring Ceramics 2024", members: 5 },
  { from: "Creative Hub", board: "Minimal Kitchen Inspo", members: 12 },
];

const activityItems = [
  { user: "Clara Montes", action: "saved your pin", item: "Walnut Lounge Chair", time: "15 min ago" },
  { user: "Studio Form", action: "started following you", item: "", time: "1 h ago" },
  { user: "Artisan Collective", action: "commented on", item: "Ephemeral Violets", time: "2 h ago" },
  { user: "Vogue Digital", action: "liked your pin", item: "Shadow Geometry", time: "4 h ago" },
  { user: "Handcrafted Stories", action: "added a pin to", item: "Woodcraft Board", time: "6 h ago" },
];

/* ───────────── component ───────────── */

export default function CommunityPage() {
  const [activeTab, setActiveTab] = useState<"feed" | "activity" | "groups">("feed");
  const [expandedComments, setExpandedComments] = useState<Record<number, boolean>>({});

  const toggleComments = (id: number) =>
    setExpandedComments((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <>
      <Navbar />
      <main className="max-w-screen-2xl mx-auto px-4 md:px-8 pt-10 pb-24">
        {/* Page Header */}
        <section className="mb-10">
          <h1 className="font-[var(--font-headline)] text-4xl md:text-5xl text-primary editorial-shadow tracking-tight">
            Community
          </h1>
          <p className="text-on-surface-variant mt-2 text-lg max-w-2xl">
            Connect with creators, join conversations, and discover what inspires the people you follow.
          </p>
        </section>

        {/* Tab Switcher */}
        <div className="flex items-center gap-2 p-1.5 bg-surface-container rounded-full w-fit mb-10">
          {(["feed", "activity", "groups"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-8 py-2.5 rounded-full font-bold text-sm transition-all capitalize ${
                activeTab === tab
                  ? "bg-surface-container-lowest text-primary shadow-sm"
                  : "text-on-surface-variant font-medium hover:bg-surface-container-high"
              }`}
            >
              {tab === "feed" ? "Feed" : tab === "activity" ? "Activity" : "Groups"}
            </button>
          ))}
        </div>

        {/* Feed + Sidebar layout */}
        {activeTab === "feed" && (
          <div className="flex flex-col lg:flex-row gap-10">
            {/* Main Feed */}
            <div className="flex-1 space-y-8">
              {feedPosts.map((post) => (
                <article
                  key={post.id}
                  className="bg-surface-container-lowest rounded-2xl border border-outline-variant/20 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                >
                  {/* Post Header */}
                  <div className="flex items-center gap-3 px-6 pt-6 pb-4">
                    <div className="w-11 h-11 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-sm shrink-0">
                      {post.user.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <Link href="/creator/clara-montes" className="font-bold text-on-background hover:text-primary transition-colors">
                        {post.user.name}
                      </Link>
                      <p className="text-on-surface-variant text-xs">
                        {post.user.handle} &middot; {post.timestamp}
                      </p>
                    </div>
                    <button className="w-9 h-9 rounded-full hover:bg-surface-container flex items-center justify-center text-on-surface-variant transition-colors">
                      <span className="material-symbols-outlined text-[20px]">more_horiz</span>
                    </button>
                  </div>

                  {/* Post Text */}
                  <p className="px-6 pb-4 text-on-background leading-relaxed text-[15px]">{post.text}</p>

                  {/* Post Image */}
                  {post.image && (
                    <div className="px-6 pb-4">
                      <img
                        src={post.image}
                        alt="Post attachment"
                        className="w-full rounded-xl object-cover max-h-[480px]"
                      />
                    </div>
                  )}

                  {/* Action Bar */}
                  <div className="flex items-center gap-1 px-6 pb-3 border-t border-outline-variant/15 pt-3">
                    <button className="flex items-center gap-1.5 px-3 py-2 rounded-full hover:bg-surface-container text-on-surface-variant transition-colors text-sm">
                      <span className="material-symbols-outlined text-[20px]">favorite</span>
                      <span className="font-semibold">{post.likes}</span>
                    </button>
                    <button
                      onClick={() => toggleComments(post.id)}
                      className="flex items-center gap-1.5 px-3 py-2 rounded-full hover:bg-surface-container text-on-surface-variant transition-colors text-sm"
                    >
                      <span className="material-symbols-outlined text-[20px]">chat_bubble_outline</span>
                      <span className="font-semibold">{post.comments.length}</span>
                    </button>
                    <button className="flex items-center gap-1.5 px-3 py-2 rounded-full hover:bg-surface-container text-on-surface-variant transition-colors text-sm">
                      <span className="material-symbols-outlined text-[20px]">share</span>
                      <span className="font-semibold">{post.shares}</span>
                    </button>
                    <div className="flex-1" />
                    <button className="flex items-center gap-1.5 px-3 py-2 rounded-full hover:bg-surface-container text-on-surface-variant transition-colors text-sm">
                      <span className="material-symbols-outlined text-[20px]">bookmark</span>
                      <span className="font-semibold">{post.saves}</span>
                    </button>
                  </div>

                  {/* Comment Thread */}
                  {expandedComments[post.id] && post.comments.length > 0 && (
                    <div className="px-6 pb-5 space-y-3 border-t border-outline-variant/15 pt-4 bg-surface-container/30">
                      {post.comments.map((comment, ci) => (
                        <div key={ci} className="flex gap-3">
                          <div className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant font-bold text-xs shrink-0">
                            {comment.user.charAt(0)}
                          </div>
                          <div>
                            <span className="font-bold text-sm text-on-background">{comment.user}</span>
                            <p className="text-on-surface-variant text-sm leading-relaxed">{comment.text}</p>
                          </div>
                        </div>
                      ))}
                      {/* Reply Input */}
                      <div className="flex gap-3 pt-2">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-xs shrink-0">
                          Y
                        </div>
                        <input
                          type="text"
                          placeholder="Write a reply..."
                          className="flex-1 bg-surface-container-lowest border border-outline-variant/30 rounded-full px-4 py-2 text-sm text-on-background placeholder:text-on-surface-variant/50 focus:outline-none focus:border-primary transition-colors"
                        />
                      </div>
                    </div>
                  )}
                </article>
              ))}
            </div>

            {/* Sidebar */}
            <aside className="w-full lg:w-[360px] shrink-0 space-y-8">
              {/* Trending Discussions */}
              <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant/20 p-6">
                <h2 className="font-[var(--font-headline)] text-xl text-primary mb-4 flex items-center gap-2">
                  <span className="material-symbols-outlined text-secondary">local_fire_department</span>
                  Trending Discussions
                </h2>
                <ul className="space-y-3">
                  {trendingTopics.map((topic) => (
                    <li key={topic.tag}>
                      <Link
                        href={`/explore?q=${encodeURIComponent(topic.tag)}`}
                        className="flex items-center justify-between group"
                      >
                        <span className="font-semibold text-secondary group-hover:text-primary transition-colors">
                          {topic.tag}
                        </span>
                        <span className="text-on-surface-variant text-xs">{topic.posts}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Creator Spotlights */}
              <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant/20 p-6">
                <h2 className="font-[var(--font-headline)] text-xl text-primary mb-4 flex items-center gap-2">
                  <span className="material-symbols-outlined text-secondary">auto_awesome</span>
                  Creator Spotlights
                </h2>
                <div className="flex gap-4 overflow-x-auto pb-2 -mx-2 px-2">
                  {spotlightCreators.map((creator) => (
                    <Link
                      key={creator.name}
                      href="/creator/clara-montes"
                      className="flex flex-col items-center gap-2 min-w-[100px] group"
                    >
                      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-lg group-hover:scale-110 transition-transform shadow-md">
                        {creator.avatar}
                      </div>
                      <span className="font-bold text-xs text-on-background text-center leading-tight">
                        {creator.name}
                      </span>
                      <span className="text-on-surface-variant text-[10px] text-center">{creator.specialty}</span>
                      <span className="text-secondary text-[10px] font-semibold">{creator.followers}</span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Collaboration Invites */}
              <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant/20 p-6">
                <h2 className="font-[var(--font-headline)] text-xl text-primary mb-4 flex items-center gap-2">
                  <span className="material-symbols-outlined text-secondary">group_add</span>
                  Board Invites
                </h2>
                {boardInvites.map((invite) => (
                  <div
                    key={invite.board}
                    className="flex flex-col gap-3 py-4 border-b border-outline-variant/15 last:border-0 last:pb-0 first:pt-0"
                  >
                    <div>
                      <p className="font-bold text-sm text-on-background">{invite.from}</p>
                      <p className="text-on-surface-variant text-xs">
                        Invited you to collaborate on{" "}
                        <span className="font-semibold text-secondary">{invite.board}</span>
                      </p>
                      <p className="text-on-surface-variant/60 text-[10px] mt-0.5">
                        {invite.members} members
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <button className="px-5 py-1.5 rounded-full bg-primary text-white text-xs font-bold hover:bg-primary/90 transition-colors">
                        Accept
                      </button>
                      <button className="px-5 py-1.5 rounded-full border border-outline-variant/30 text-on-surface-variant text-xs font-semibold hover:border-primary transition-colors">
                        Decline
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        )}

        {/* Activity Tab */}
        {activeTab === "activity" && (
          <div className="max-w-2xl">
            <div className="space-y-1">
              {activityItems.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-4 px-5 py-4 rounded-xl hover:bg-surface-container transition-colors"
                >
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-sm shrink-0">
                    {item.user.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-on-background">
                      <span className="font-bold">{item.user}</span>{" "}
                      <span className="text-on-surface-variant">{item.action}</span>{" "}
                      {item.item && (
                        <Link href="/item/walnut-lounge-chair" className="font-semibold text-secondary hover:text-primary transition-colors">
                          {item.item}
                        </Link>
                      )}
                    </p>
                    <p className="text-on-surface-variant/60 text-xs mt-0.5">{item.time}</p>
                  </div>
                  <span className="material-symbols-outlined text-on-surface-variant/40 text-[20px]">
                    chevron_right
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Groups Tab */}
        {activeTab === "groups" && (
          <div className="max-w-2xl">
            <div className="text-center py-20">
              <span className="material-symbols-outlined text-6xl text-on-surface-variant/30 mb-4 block">
                groups
              </span>
              <h2 className="font-[var(--font-headline)] text-2xl text-primary mb-2">Groups coming soon</h2>
              <p className="text-on-surface-variant max-w-md mx-auto">
                Create private communities around shared interests. Collaborate on boards, host discussions, and curate
                together.
              </p>
              <button className="mt-6 px-8 py-3 rounded-full bg-primary text-white font-bold text-sm hover:bg-primary/90 transition-colors shadow-md">
                Join the Waitlist
              </button>
            </div>
          </div>
        )}
      </main>

      {/* FAB */}
      <button className="fixed bottom-8 right-8 md:bottom-12 md:right-12 w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary text-white shadow-xl flex items-center justify-center hover:scale-110 transition-transform z-40">
        <span className="material-symbols-outlined text-3xl">edit</span>
      </button>

      <Footer />
      <MobileNav />
    </>
  );
}
