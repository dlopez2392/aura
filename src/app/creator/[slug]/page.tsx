import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileNav from "@/components/MobileNav";
import Link from "next/link";

/* ------------------------------------------------------------------ */
/*  Sample Data                                                        */
/* ------------------------------------------------------------------ */

const creator = {
  name: "Artisan Woodworks",
  slug: "artisan-woodworks",
  bio: "Handcrafted fine furniture & sculptural wood art rooted in tradition. Every piece begins as a conversation between maker and material -- shaped by hand, finished with patience, built to outlast trends.",
  location: "Portland, OR",
  followers: 12_840,
  verified: true,
  coverImage: "/creators/artisan-woodworks/cover.jpg",
  avatar: "/creators/artisan-woodworks/avatar.jpg",
  memberSince: "2022",
};

const stats = {
  monthlyEarnings: 18_420,
  totalSales: 342,
  conversionRate: 4.7,
  affiliateCommission: 2_165,
};

const products = [
  {
    id: "1",
    title: "Hand-Carved Walnut Chair",
    price: 1_850,
    image: "/creators/artisan-woodworks/products/walnut-chair.jpg",
    rating: 4.9,
    reviews: 47,
    badge: "Handmade",
    affiliatePercent: 12,
  },
  {
    id: "2",
    title: "Live Edge Coffee Table",
    price: 2_400,
    image: "/creators/artisan-woodworks/products/coffee-table.jpg",
    rating: 5.0,
    reviews: 31,
    badge: "Limited Edition",
    affiliatePercent: 10,
  },
  {
    id: "3",
    title: "Sculptural Bowl Set",
    price: 320,
    image: "/creators/artisan-woodworks/products/bowl-set.jpg",
    rating: 4.8,
    reviews: 89,
    badge: "Handmade",
    affiliatePercent: 15,
  },
  {
    id: "4",
    title: "Custom Shelf Unit",
    price: 1_200,
    image: "/creators/artisan-woodworks/products/shelf-unit.jpg",
    rating: 4.7,
    reviews: 24,
    badge: "Made to Order",
    affiliatePercent: 12,
  },
];

const galleryImages = [
  { src: "/creators/artisan-woodworks/gallery/1.jpg", alt: "Workshop detail shot" },
  { src: "/creators/artisan-woodworks/gallery/2.jpg", alt: "Walnut grain close-up" },
  { src: "/creators/artisan-woodworks/gallery/3.jpg", alt: "Chair joinery process" },
  { src: "/creators/artisan-woodworks/gallery/4.jpg", alt: "Finished dining set in home" },
  { src: "/creators/artisan-woodworks/gallery/5.jpg", alt: "Live edge slab selection" },
  { src: "/creators/artisan-woodworks/gallery/6.jpg", alt: "Hand-planing detail" },
];

const reviews = [
  {
    id: "r1",
    author: "Maya L.",
    avatar: "/avatars/maya.jpg",
    rating: 5,
    date: "Feb 2026",
    text: "The walnut chair is absolutely stunning. You can feel the care in every curve. Worth every penny and then some.",
  },
  {
    id: "r2",
    author: "James K.",
    avatar: "/avatars/james.jpg",
    rating: 5,
    date: "Jan 2026",
    text: "Commissioned a custom bookshelf and the communication throughout was impeccable. The final piece exceeded my expectations.",
  },
  {
    id: "r3",
    author: "Priya S.",
    avatar: "/avatars/priya.jpg",
    rating: 4,
    date: "Dec 2025",
    text: "Beautiful bowl set -- gave it as a wedding gift and it was the highlight of the table. Packaging was thoughtful too.",
  },
];

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

function Stars({ rating, size = "text-sm" }: { rating: number; size?: string }) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  return (
    <span className={`inline-flex items-center gap-0.5 text-amber-500 ${size}`}>
      {Array.from({ length: full }).map((_, i) => (
        <span key={i} className="material-symbols-outlined !text-[inherit] !leading-none" style={{ fontSize: "inherit" }}>
          star
        </span>
      ))}
      {half && (
        <span className="material-symbols-outlined !text-[inherit] !leading-none" style={{ fontSize: "inherit" }}>
          star_half
        </span>
      )}
    </span>
  );
}

function BadgePill({ label }: { label: string }) {
  const colors: Record<string, string> = {
    Handmade: "bg-emerald-100 text-emerald-800",
    "Limited Edition": "bg-amber-100 text-amber-800",
    "Made to Order": "bg-violet-100 text-violet-800",
  };
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${colors[label] ?? "bg-gray-100 text-gray-700"}`}>
      <span className="material-symbols-outlined !text-xs">verified</span>
      {label}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default async function CreatorStorefront({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const overallRating = (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1);

  return (
    <div className="flex min-h-screen flex-col bg-surface text-on-surface">
      <Navbar />

      {/* ====== HERO BANNER ====== */}
      <section className="relative">
        {/* Cover image */}
        <div className="h-56 w-full bg-gradient-to-br from-[#451646] via-[#6b2fa0] to-[#873da6] sm:h-72 lg:h-80">
          <img
            src={creator.coverImage}
            alt=""
            className="h-full w-full object-cover opacity-60 mix-blend-overlay"
          />
        </div>

        {/* Profile card overlapping the cover */}
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="relative -mt-20 flex flex-col items-center gap-4 sm:flex-row sm:items-end sm:gap-6">
            {/* Avatar */}
            <div className="relative shrink-0">
              <div className="h-36 w-36 overflow-hidden rounded-full border-4 border-surface bg-surface-container shadow-lg">
                <img
                  src={creator.avatar}
                  alt={creator.name}
                  className="h-full w-full object-cover"
                />
              </div>
              {creator.verified && (
                <span className="absolute bottom-1 right-1 flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-white shadow">
                  <span className="material-symbols-outlined !text-lg">verified</span>
                </span>
              )}
            </div>

            {/* Info */}
            <div className="flex flex-1 flex-col items-center gap-3 pb-2 text-center sm:items-start sm:text-left">
              <div>
                <h1 className="font-[var(--font-headline)] text-3xl font-bold text-primary lg:text-4xl">
                  {creator.name}
                </h1>
                <p className="mt-1 max-w-xl text-on-surface-variant">{creator.bio}</p>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-sm text-on-surface-variant">
                <span className="inline-flex items-center gap-1">
                  <span className="material-symbols-outlined !text-base">location_on</span>
                  {creator.location}
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="material-symbols-outlined !text-base">group</span>
                  {creator.followers.toLocaleString()} followers
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="material-symbols-outlined !text-base">calendar_month</span>
                  Member since {creator.memberSince}
                </span>
              </div>

              <div className="flex gap-3">
                <button className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#5c1e5e] hover:shadow-lg">
                  <span className="material-symbols-outlined !text-lg">person_add</span>
                  Follow
                </button>
                <a
                  href="#commission"
                  className="inline-flex items-center gap-2 rounded-full border border-secondary px-6 py-2.5 text-sm font-semibold text-secondary transition hover:bg-secondary-container"
                >
                  <span className="material-symbols-outlined !text-lg">draw</span>
                  Commission
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====== REVENUE STATS BAR (creator's own view) ====== */}
      <section className="mt-10 border-y border-[#e8dce9] bg-primary-fixed/30">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-around gap-4 px-4 py-4 sm:px-6">
          {[
            { label: "Monthly Earnings", value: `$${stats.monthlyEarnings.toLocaleString()}`, icon: "payments" },
            { label: "Total Sales", value: stats.totalSales.toLocaleString(), icon: "shopping_bag" },
            { label: "Conversion Rate", value: `${stats.conversionRate}%`, icon: "trending_up" },
            { label: "Affiliate Commission", value: `$${stats.affiliateCommission.toLocaleString()}`, icon: "share" },
          ].map((s) => (
            <div key={s.label} className="flex items-center gap-3 text-center">
              <span className="material-symbols-outlined text-secondary !text-2xl">{s.icon}</span>
              <div className="text-left">
                <p className="text-xs uppercase tracking-wider text-on-surface-variant">{s.label}</p>
                <p className="font-[var(--font-headline)] text-xl font-bold text-primary">{s.value}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ====== SHOP SECTION ====== */}
      <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="font-[var(--font-headline)] text-2xl font-bold text-primary">Shop</h2>
        <p className="mt-1 text-on-surface-variant">Browse handmade originals and limited editions</p>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => (
            <div
              key={p.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#e8dce9] bg-surface-container shadow-sm transition hover:shadow-md"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden bg-[#f3ecf4]">
                <img
                  src={p.image}
                  alt={p.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute left-2 top-2">
                  <BadgePill label={p.badge} />
                </div>
                {/* Quick save */}
                <button
                  className="absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-full bg-white/80 text-primary opacity-0 shadow backdrop-blur-sm transition group-hover:opacity-100 hover:bg-white"
                  aria-label="Save to Board"
                >
                  <span className="material-symbols-outlined !text-xl">bookmark</span>
                </button>
              </div>

              {/* Details */}
              <div className="flex flex-1 flex-col gap-2 p-4">
                <h3 className="font-semibold leading-snug text-on-surface">{p.title}</h3>

                <div className="flex items-center gap-2 text-sm">
                  <Stars rating={p.rating} />
                  <span className="text-on-surface-variant">({p.reviews})</span>
                </div>

                <p className="font-[var(--font-headline)] text-xl font-bold text-primary">
                  ${p.price.toLocaleString()}
                </p>

                <p className="inline-flex items-center gap-1 text-xs text-secondary">
                  <span className="material-symbols-outlined !text-sm">share</span>
                  Earn {p.affiliatePercent}% sharing this
                </p>

                <div className="mt-auto flex gap-2 pt-3">
                  <button className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-primary px-3 py-2 text-sm font-semibold text-white transition hover:bg-[#5c1e5e]">
                    <span className="material-symbols-outlined !text-base">add_shopping_cart</span>
                    Add to Cart
                  </button>
                  <button
                    className="flex items-center justify-center rounded-full border border-secondary p-2 text-secondary transition hover:bg-secondary-container"
                    aria-label="Save to Board"
                  >
                    <span className="material-symbols-outlined !text-lg">bookmark_border</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ====== PORTFOLIO / GALLERY ====== */}
      <section className="bg-primary-fixed/20 py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-[var(--font-headline)] text-2xl font-bold text-primary">Portfolio</h2>
          <p className="mt-1 text-on-surface-variant">Process, inspiration, and behind-the-scenes</p>

          <div className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-3">
            {galleryImages.map((img, i) => (
              <div
                key={i}
                className="mb-4 break-inside-avoid overflow-hidden rounded-2xl border border-[#e8dce9] bg-surface-container shadow-sm"
              >
                <div
                  className="bg-[#f3ecf4]"
                  style={{ aspectRatio: i % 3 === 0 ? "3/4" : i % 3 === 1 ? "4/3" : "1/1" }}
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="px-3 py-2 text-sm text-on-surface-variant">{img.alt}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====== COMMISSION REQUEST FORM ====== */}
      <section id="commission" className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6">
        <h2 className="font-[var(--font-headline)] text-2xl font-bold text-primary">Request a Commission</h2>
        <p className="mt-1 text-on-surface-variant">
          Describe your vision and we will get back to you within 48 hours.
        </p>

        <form className="mt-8 space-y-6 rounded-2xl border border-[#e8dce9] bg-surface-container p-6 shadow-sm">
          {/* Description */}
          <div>
            <label htmlFor="desc" className="mb-1.5 block text-sm font-medium text-on-surface">
              Project Description
            </label>
            <textarea
              id="desc"
              rows={5}
              placeholder="Tell us about the piece you have in mind -- materials, dimensions, intended use..."
              className="w-full rounded-xl border border-[#d5c6d6] bg-surface px-4 py-3 text-sm text-on-surface placeholder:text-on-surface-variant/60 focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/30"
            />
          </div>

          {/* Budget + Timeline row */}
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="budget" className="mb-1.5 block text-sm font-medium text-on-surface">
                Budget Range
              </label>
              <select
                id="budget"
                className="w-full rounded-xl border border-[#d5c6d6] bg-surface px-4 py-3 text-sm text-on-surface focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/30"
              >
                <option value="">Select a range</option>
                <option>Under $500</option>
                <option>$500 -- $1,000</option>
                <option>$1,000 -- $2,500</option>
                <option>$2,500 -- $5,000</option>
                <option>$5,000+</option>
              </select>
            </div>

            <div>
              <label htmlFor="timeline" className="mb-1.5 block text-sm font-medium text-on-surface">
                Desired Timeline
              </label>
              <select
                id="timeline"
                className="w-full rounded-xl border border-[#d5c6d6] bg-surface px-4 py-3 text-sm text-on-surface focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/30"
              >
                <option value="">Select timeline</option>
                <option>Flexible / No rush</option>
                <option>1 -- 2 months</option>
                <option>2 -- 4 months</option>
                <option>4 -- 6 months</option>
                <option>6+ months</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#5c1e5e] hover:shadow-lg"
          >
            <span className="material-symbols-outlined !text-lg">send</span>
            Submit Request
          </button>
        </form>
      </section>

      {/* ====== REVIEWS SECTION ====== */}
      <section className="border-t border-[#e8dce9] bg-primary-fixed/20 py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-[var(--font-headline)] text-2xl font-bold text-primary">Reviews</h2>
              <div className="mt-2 flex items-center gap-3">
                <span className="font-[var(--font-headline)] text-5xl font-bold text-primary">{overallRating}</span>
                <div>
                  <Stars rating={Number(overallRating)} size="text-lg" />
                  <p className="text-sm text-on-surface-variant">
                    Based on {reviews.length} review{reviews.length !== 1 && "s"}
                  </p>
                </div>
              </div>
            </div>

            <button className="inline-flex items-center gap-2 rounded-full border border-secondary px-5 py-2.5 text-sm font-semibold text-secondary transition hover:bg-secondary-container">
              <span className="material-symbols-outlined !text-lg">rate_review</span>
              Write a Review
            </button>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {reviews.map((r) => (
              <div
                key={r.id}
                className="flex flex-col gap-3 rounded-2xl border border-[#e8dce9] bg-surface-container p-5 shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full bg-[#f3ecf4]">
                    <img src={r.avatar} alt={r.author} className="h-full w-full object-cover" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-on-surface">{r.author}</p>
                    <p className="text-xs text-on-surface-variant">{r.date}</p>
                  </div>
                </div>
                <Stars rating={r.rating} />
                <p className="text-sm leading-relaxed text-on-surface-variant">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <MobileNav />
    </div>
  );
}
