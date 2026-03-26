import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileNav from "@/components/MobileNav";
import Link from "next/link";

const relatedItems = [
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDSOHlNvgM9gPYE4-y0PPucGBCBurQt_3jtQK4XTVCqQzp3l-f9bRHG_TDgFoS0SAl316C4lVrjqq8Nov8e9LGmTUPuTkI6rZQniZp3l8m_h2AL0oxF0pt-Y4Qpna3nHNkOehfzdnCICNQLtBsfP7gVf4KO3poiTma76m39nfNic3qpGzCTnS3mg5O4wTQSbZHsJurBwDUvYeppces8xxIE9tnAmMrmEJ_8IUFyFlx3kqAr-u-FwhHjX9nT1MEltjL2zsCDbLT8mhY",
    title: "Sculptural Settee",
    category: "Modern Collection",
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBRacwp8enuQ5Yu0WleaiZ-beQ5zonRwQ0eV5jIFFr70cMdVha8E_PrfXkLYbecRKn16EL5DZ8KoHOzlAd_DJoH3DlL_SpUBK5P-7AHq81rHB4J3ncQ_Y3r1ckcuryC2eivoouiKqOJDtA-14kpnq-QZeGKuhtqPpwAFNGm14Gr_TtJk2TlLgECJkttuVaMPzW9vcU6md9cy99vB85nsoR89DdEfBwGAfJEKHreD6k_xm_ZJ4Y8IxXOpvxsvI6r62hEPUSxHIxmxQU",
    title: "Silent Joints",
    category: "Technique Series",
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAdDPTtjldPzK9E7AvUrlU2wTz1LGlUo87nyrgFIo0mSZcc3V2T9Eo9AY4NvNW1cVnz_b1IaPyvVW0K5rz9CfU7D8A9flyDaXpNGh-mucspuKEwu1OIcliSxTV5sDi5-Mpu_93MjhFR6uuAsutFm5manHZ4wnQMP3hyrAe4j9iDm_yJEuvpuI81iCV_H1N1HNqf7FNkuPNTvMCuJf2MQMnxw-5kXz64tCNxzpyYnfPoJ-MW63BFwONXoIzvvWjyoQnDr8WgwYV0Ll0",
    title: "River Basin Table",
    category: "Limited Edition",
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAo8cPF9VpJ3Z98WqgNeI0tw1XAS357iu_-TeqCjSa_pDR4xkPBJo8mL7_0pUiNarQICNtqpPzI3mRxNjALte61qEFo9OnkTufABAYRKaX0VFJq-tguHRd68e7oZpvYg1AHp6Cnx4_nwFJ5Z24A5bK7hYl7pCYlCtFr_MT97BMsiM7JblX2ZNJv3WJZE5HbQBcZDpNGoE0iFUbcmQsY3YuXCiqot_uzqVmyT27oXOkFr1T4Dk_vDraleeXEHDWAX2XapfRtUhcYqFQ",
    title: "Curated Living",
    category: "Interiors",
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAA-AmfmmUdSK0kGuXgMPVIx9yh3BvGkfsfXTFBArT3VZjZNAnEIDrOXtmTzjAbFnujtbv8Hg7XmezddPhv-zOIFvzHbgW7SabDSfPW6zMhzFc-zs6E5Mo_7lTDgtA0_0DEMiaNrsZICf4n9ckHoOMwmFUpvEjXVM0fgzav0ELl-RV5VjCa2SpdXzY5nEIgFoz4b7qfre28uGHRKTsNxfFlSvkKh-xB5_NxgYBYBdXAl5p0jqk-B0IXegHpo8Z1RH8ZlADE3h5fjYE",
    title: "Woven Tactility",
    category: "Materials",
  },
];

export default function ItemPage() {
  return (
    <>
      <Navbar />
      <main className="max-w-screen-2xl mx-auto px-8 pt-12 pb-24">
        {/* Detail Section */}
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          {/* Left: Images */}
          <div className="w-full lg:w-[60%] flex-shrink-0">
            <div className="rounded-xl overflow-hidden editorial-shadow bg-surface-container-low group">
              <img
                alt="Hand-Carved Walnut Lounge Chair"
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDP_gwKeHaG_XuscjkLo-m-fVsIY3ZA-yhIz3B6rLApC0jkmuSVZf9r8bdL-l7dF38bsQQDHY-Ih3uTkGir_TWAYD6p84T2bTHaRJAbvYTgBNXeSi7E0YLUL6zYHuzWDScIuWhflnhlMWRIIeFaQQrrpQ9K7iCcJQ0_YgGRheBcJ5ijAh3pBPcWggO5ILs9gg6BgMhMF9gHREWd4q7uiOG49hbk-Mzf_7x0omTUK4yy5WGf0q2eIif-nYZSSG2eZfn4JINV0D4OK8c"
              />
            </div>
            <div className="mt-8 grid grid-cols-2 gap-8">
              <div className="rounded-lg overflow-hidden h-64">
                <img
                  alt="Detail view 1"
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuC_UxYHM2bhjvzf_JimHo4J2Lx1LF7tc_Y-yf_nVAMZW0QRxtrZ8blVDeE5ul6ItPLfUZKulbMSl4DMEdvAz0SNi27pY7bjCFNBnGdU92MFB5YP3TitvLd0W4W5FscZ4VrOq4uMp6NOKLEpJe4XBoqRZ8fp9i84cWWEC2if1CVfH_VuRAhvcyl9kIB9qDkYNkkVKQ2_nBPy3BV3aJOeSSBWGuwcGJFkfkmzJyxoaguLCzcuse0-jQcG4zooW45ulArQNPNkW-FtNPw"
                />
              </div>
              <div className="rounded-lg overflow-hidden h-64">
                <img
                  alt="Detail view 2"
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDjCqctHzz3jrbgP7aOQLE1MJecL-hJyI3yhpSlntXeVfBLThFgzQZsHpKQdNgGXKXM6h8_jshWWYddm9fMJ_sw7bCa-O8DyfADCGUvS-LTIXXPGBqRU2I06IVh8trJL2RBsWb24_4HFoVrd50flLe_fXREPO2ksuOWCOrp4QEwJa45DNBAKcHY6mYLXiIQM0xlMI-MzV6QIE7n5pAB2Zwq9kzebk5aPf7HrRaf0fUUvaX8e-X0Zh_e1D8_IkUdUYqYsPYRZQJ0_Cc"
                />
              </div>
            </div>
          </div>

          {/* Right: Sticky Info */}
          <aside className="w-full lg:w-[40%] lg:sticky lg:top-32 space-y-10">
            <div className="space-y-4">
              <h1 className="font-[var(--font-headline)] text-5xl text-primary leading-tight tracking-tight">
                Hand-Carved Walnut Lounge Chair
              </h1>
              <div className="flex items-center gap-4 py-4">
                <img
                  alt="Creator Avatar"
                  className="w-12 h-12 rounded-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCLwW7FHsJkKMFEaZ9zKdVedTElxGTPH7z1XE9oqvF2t6xVfVlVTrQpdZ-UzAs2B_ncFSbD0IKPLqPAJw5TU8mI3PGF6my2IqwvGdsc_c_xFGC1qJQulRl__FWh9S2qB3wduYtkXmqvhQQ8mBsbKg_Xm15WJtnzG3ln4FKOjRBIqW0Oe19XymnyGe1EgzA2_10jp4KybJWV6xV-QN7hhpQz8bM0lf8ufMk3A5twE2IoNQa9lePsLcFjuKlrURG424sppXoT6vpSxvc"
                />
                <div>
                  <p className="text-xs uppercase tracking-widest text-on-surface-variant">
                    Curated by
                  </p>
                  <a
                    className="font-bold text-lg text-primary hover:text-secondary transition-colors italic"
                    href="#"
                  >
                    Artisan Woodworks
                  </a>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <p className="text-lg text-on-surface-variant leading-relaxed">
                A masterful marriage of organic form and structural integrity.
                This lounge chair is sculpted from a single block of premium
                black walnut, celebrating the natural imperfections and rhythms
                of the wood.
              </p>
              <div className="flex flex-wrap gap-3">
                {[
                  "#Woodworking",
                  "#ModernFurniture",
                  "#Handmade",
                  "#AuraInspiration",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="px-4 py-1.5 bg-surface-container-high rounded-full text-sm font-medium text-primary"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-4 pt-6">
              <button className="w-full py-5 px-8 rounded-full bg-gradient-to-r from-primary to-secondary text-white font-bold text-lg hover:scale-[1.03] transition-transform editorial-shadow flex items-center justify-center gap-3">
                <span
                  className="material-symbols-outlined"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  bookmark
                </span>
                Save to Board
              </button>
              <div className="flex gap-4">
                <button className="flex-1 py-4 px-6 rounded-full border border-outline-variant/30 text-primary font-bold hover:bg-surface-container-low transition-colors flex items-center justify-center gap-2">
                  <span className="material-symbols-outlined">share</span>
                  Share
                </button>
                <button className="flex-1 py-4 px-6 rounded-full border border-outline-variant/30 text-primary font-bold hover:bg-surface-container-low transition-colors flex items-center justify-center gap-2">
                  <span className="material-symbols-outlined">open_in_new</span>
                  Visit Source
                </button>
              </div>
            </div>

            <div className="pt-8">
              <div className="bg-gradient-to-r from-transparent via-outline-variant/20 to-transparent h-px mb-8" />
              <div className="bg-surface-container-low p-8 rounded-xl space-y-4">
                <h3 className="font-[var(--font-headline)] text-xl text-primary italic">
                  Inspiration Notes
                </h3>
                <p className="text-sm text-on-surface-variant italic leading-relaxed">
                  &ldquo;The goal was to create a piece that looks like it grew
                  out of the forest floor, already shaped for human
                  comfort.&rdquo; &mdash; Marcus Thorne, Artisan Woodworks.
                </p>
              </div>
            </div>
          </aside>
        </div>

        {/* More Like This */}
        <section className="mt-32">
          <div className="flex justify-between items-end mb-12">
            <div className="space-y-2">
              <span className="text-xs uppercase tracking-[0.2em] text-secondary font-bold">
                Recommended
              </span>
              <h2 className="font-[var(--font-headline)] text-4xl text-primary">
                More Like This
              </h2>
            </div>
            <Link
              href="/explore"
              className="text-primary font-bold underline decoration-secondary underline-offset-8 hover:text-secondary transition-colors"
            >
              View All Works
            </Link>
          </div>
          <div className="columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-8 space-y-8">
            {relatedItems.map((item) => (
              <div key={item.title} className="break-inside-avoid group cursor-pointer">
                <div className="relative rounded-lg overflow-hidden editorial-shadow bg-surface-container mb-4">
                  <img
                    alt={item.title}
                    className="w-full transition-transform duration-500 group-hover:scale-110"
                    src={item.src}
                  />
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button className="bg-white/90 backdrop-blur-md p-4 rounded-full text-primary scale-90 group-hover:scale-100 transition-transform">
                      <span className="material-symbols-outlined">
                        visibility
                      </span>
                    </button>
                  </div>
                </div>
                <h4 className="font-[var(--font-headline)] italic text-lg text-primary">
                  {item.title}
                </h4>
                <p className="text-xs text-on-surface-variant uppercase tracking-widest mt-1">
                  {item.category}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
      <MobileNav />
    </>
  );
}
