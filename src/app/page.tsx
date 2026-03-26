import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileNav from "@/components/MobileNav";
import Link from "next/link";

const feedItems = [
  { src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBe56n2ipxstbgsd2Ocjs6KxuyR-eFfkR5JO_LwF5819D8u1PAB9u7Mje2WBmoen_57T6EwYLmaKqCVq4nmM8ORFcXE7fmqRsTsKltcopnPKjYRvp1S19zD6M1g-U1zG-Ow0VyYI7OxBsp501H0jL8i_TFD8bHKF7zzufafOhbgC7efVzUGFsF0sR36pDORpspyxBtYT1ogUsLKPO-xEIWFlkGiQNKsDZnnipD1wefvU7GEQdVbcB_eXLKr4lMqSL-26VB5MTPTUYY", title: "Nordic Work" },
  { src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAwvShqpIApd7aJT_EAvm-GHv14yFrW_2BopLGME6w4JhVZNl_9fhF-y9oAkOhjWHtoYsKD89fCroopZEL5QBa1FBA71DDqNkVOeioqyfKd3TpUjPjyy9C4FUPy0Qny5jm4PmL28_rUrVlVWHFnpDuunrdsykB0rzGrEpmaf7chZoi6JaS91A98f5g9GFFXoTjgy6xkavm8JwRp0GdUUCXD7ZATnpkYJOp-Mh3hwBNiQGoet2rmMkk6VGjejstwQGflVL1bIi3twhc", title: "Luminal Form" },
  { src: "https://lh3.googleusercontent.com/aida-public/AB6AXuD_Vit6FKF0FO5lgtW8F7NfcivofEsIb4g8VMh0YFtlBO-2jmSrmng_F1IpQcNxzq8joJ0l4mn3KA4uK0FLDlFQUTpvpn6rKhcKw75-tvF5PO0JtMjobet_iXdeFdUkcfMI6mJ6HPF9wDTBHkxoOJfm0hGMMlYw9n08mdTHwMSP-Fwzfi18WH4v73Dzo7_wjS1t1gDaJLHOaQGaC_tW78pdcKZlOAZS0JpVMj78Z1sqkoMuaDRmPs1K0QSSK5_RfB3cboWMowHvlAg", title: "Fluid Glass" },
  { src: "https://lh3.googleusercontent.com/aida-public/AB6AXuA81C9tb-q7UvSeuWo-3D-aJvOzGBl05NCcUSE5qg4c6VTx7VwvQV2sQxJTQrsyJUv3d43SLX6HE050c901pWYwbkLXYSFu2Gmi1BoJpNQzTeSw20IBYIIHe7_N-csZO9NPF96SWQJ9AZ_6KQD06b9XQoNOmSbPh84nj0se18wevUIvayU1E-yObt0iGTBT2CIgAbZIjfmn5ofsEga6xX_u_zGwS1NPQl01cWZgSBs4M_FnAJMXQ6k2JMhPtJd6a_4nbeKzylLlAwM", title: "Green Rhythm" },
  { src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBZOOlUVzF9F0ru5oVakEFsPMtMNkc-sA5EwsvcK-KtXFzu-FoA7eMCj0oGm_0TIDJIIT62DV8zhVDGq3XZEv2uimtQE1txAR5RbgNqr1wYbOLd5Qy5G48lrjwu7jSCvkIHec68-JZu7l5XqYi15K5z_Csrw0-xImGkHVg1BngFORDiOicXJrr5RWmBzlocO1jx6mfibF3VYhHM3RD7oSbY05bZxcZp7mXygKNWlCCV3C2WkJr3S-fNlVeIAKAl890h_JqVgW-lulM", title: "Tonal Textile" },
  { src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBwXPYpxfs-XFra90WeWAg8VJbSfgh1ybAZs_caEZ3cx4lGJYLjHnptTksYwNUeDl1CPtZ8eYWHJncsNqsjMYNqxjlMEHt_c4Ez7rl5azd1_GXsF3pq7ltHpiDAGJ2_gkMkLC0o1gBRpuAV3wSZ33c9fnaAg-OQ_ihKJNy-CKdaNe2cJdt_lbfWSGyCXExm0zMqL5TQ1y9FemELR-2HsA0JxcEaBVK9YtzD9EG5bXZMch9Btq4FaAo6RQbcYZY1i0CUFl2BGqOiLpY", title: "Spiral Logic" },
];

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="max-w-screen-2xl mx-auto px-8 md:px-16 space-y-32 pt-16">
        {/* Hero */}
        <section className="relative">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 z-10">
              <h1 className="font-[var(--font-headline)] text-5xl md:text-7xl lg:text-8xl tracking-tight text-primary leading-[1.1] mb-8">
                The art of <br />
                <span className="italic text-secondary">Discovery.</span>
              </h1>
              <p className="text-xl text-on-surface-variant max-w-xl mb-12 leading-relaxed">
                Aura is your digital curator, weaving together threads of high-end craftsmanship, architectural wood, and the intricate details of modern fashion into a seamless visual narrative.
              </p>
              <div className="flex flex-wrap gap-6">
                <Link href="/onboarding" className="px-10 py-5 bg-gradient-to-br from-primary to-secondary text-white rounded-full font-bold shadow-xl hover:scale-[1.03] transition-transform duration-300">Start Discovering</Link>
                <Link href="/explore" className="px-10 py-5 border-2 border-primary text-primary rounded-full font-bold hover:bg-primary-fixed/30 transition-colors">Explore Aura</Link>
              </div>
            </div>
            <div className="lg:col-span-5 relative mt-12 lg:mt-0">
              <div className="aspect-[4/5] rounded-xl overflow-hidden shadow-2xl relative">
                <img alt="Modern Woodworking" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDCwmvqLzKOS6SXqlmRQKjo2iNLPtlkoTNkp3FQM06w9zpKKZiw_kcPwhBwqQWJNRl---Qd2qfQntC4uIx0ddu3KWLG1ePiE1W3UPLnMtHz3iEyjlX9zlT7prrNNYYpLMkLFrMBhlUx67X_1-r9H8c8wltHbuy3fbxcd1F2OyNSLUBVy9FKUlU1loe5C892RKw9xYxMrO6YRK_uAT3Lol7sv75SzYVK_dro60LEElPSm86zvuwwijQdv6Ndeid2jo5zrcBj3UkLKNE" />
                <div className="absolute bottom-8 left-8 right-8 p-6 glass-card rounded-lg flex justify-between items-center">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-primary mb-1">Featured Category</p>
                    <p className="font-[var(--font-headline)] text-2xl text-on-surface">Modern Woodworking</p>
                  </div>
                  <span className="material-symbols-outlined text-secondary" style={{ fontSize: 32 }}>arrow_forward</span>
                </div>
              </div>
              <div className="absolute -top-12 -right-8 w-48 h-64 rounded-lg overflow-hidden shadow-lg hidden md:block">
                <img alt="Fashion Details" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCn2NN2A92BxFEnkss-r_dtuAu_o-473Cz6yBD271XepXYCJpAHJplusfKpBGHRzdm7AHWFGLWUhf43m2fDMvQUPwX2kDy-pRFz56v2mFnucEzEJ5lf576KyqnRaSYRAoz1EXQdijn-mkIUWAwfxzRYgFAtRqMAvRdETBu4N1RIBWttnTrgOhAYry78wV-9atj63LMmiOd3k01yFuYvhMPjwKn988CkrR2DSqs_ptvVcqwumx9-t0TXAlwebvsoFlxqZLvDRaRAt_M" />
              </div>
              <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-primary-fixed rounded-full blur-3xl opacity-60" />
            </div>
          </div>
        </section>

        {/* Value Proposition */}
        <section className="space-y-16">
          <div className="max-w-3xl">
            <span className="font-bold text-secondary tracking-widest uppercase block mb-4">Value Proposition</span>
            <h2 className="font-[var(--font-headline)] text-4xl md:text-5xl text-primary leading-tight">Curation Reimagined. Every scroll is a deliberate journey through aesthetic excellence.</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { icon: "brush", title: "Handmade Crafts", desc: "Discover artisans who breathe life into raw materials, creating objects that bridge the gap between function and sculpture." },
              { icon: "architecture", title: "Structural Integrity", desc: "We focus on the geometry and soul of objects, highlighting the architectural precision behind every featured piece." },
              { icon: "auto_awesome", title: "Refined Algorithms", desc: "Our curation logic doesn\u2019t just match tags; it understands the emotional resonance of color, form, and texture." },
            ].map((item) => (
              <div key={item.title} className="space-y-6">
                <div className="w-16 h-16 bg-surface-container rounded-lg flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary text-3xl">{item.icon}</span>
                </div>
                <h3 className="font-[var(--font-headline)] text-2xl text-on-surface">{item.title}</h3>
                <p className="text-on-surface-variant leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Bento Grid */}
        <section className="space-y-12">
          <div className="text-center">
            <h2 className="font-[var(--font-headline)] text-4xl md:text-5xl text-primary mb-4">Discover Your Aesthetic</h2>
            <p className="text-on-surface-variant max-w-2xl mx-auto">Aura learns your visual language to build a gallery that feels uniquely yours.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 h-auto md:h-[800px]">
            <div className="md:col-span-2 md:row-span-2 rounded-xl overflow-hidden relative group">
              <img alt="Minimalist Space" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCpCLS79VySr0oOgSwionVhjNetzsihzCfFUMiB1EDGj2bLZybGCJeBWadPXLB4elGEEB9BE5Z6Uob6-c_7LK3PwQP9pAa84VTA7aEyYsBV0N8nZwASkRkGWUMtr7gV7LlcaOradPltRDYfzexjup8iwa482N1Jv5_Ioh4b_SnpkRMOmqIGtbEFk3JpoV03uQWoetfCzPGjzfWCI0tkHTsDQMUhwd_W43aolR3RzbiBq4XGLJJFapXeusk4KY38OUZJd6XiKk0VcxM" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-60" />
              <div className="absolute bottom-8 left-8">
                <p className="text-white/80 text-xs uppercase tracking-widest mb-2">Signature Style</p>
                <h4 className="text-white font-[var(--font-headline)] text-3xl">Brutalist Zen</h4>
              </div>
            </div>
            <div className="md:col-span-2 rounded-xl overflow-hidden relative group">
              <img alt="Fashion" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCZ7Syl560jmij3vg7IHtQ6e5seOqWCGtCwiBJEArSBQcerV5e2jHv7BWSxJjU77hPREyF45CuvgyVwSU-oz5HYtaguqVcxMD8sl2sPq-teHftN16ogh6DtG4Y6dnhj3L5ebGQ2e79Mw78XPxqi55652DNOpsXWXh3lXE0fIvWLdC0QmlwpGuXAyY6EC27TJBLmd3xK1oGxp1q99i8mzftKVvXMjeUL5zd10hQOQAg1r_VX6gaHDf1dyQHbz5Qn7vpIrAK55erTKuk" />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/60 to-transparent opacity-40" />
              <div className="absolute bottom-6 left-6">
                <h4 className="text-white font-[var(--font-headline)] text-2xl">Tailored Nuance</h4>
              </div>
            </div>
            <div className="rounded-xl overflow-hidden relative group">
              <img alt="Ceramics" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC6dPQVZWXSjS_XzhzBXOAghcgNuqS02YyYlRce4eFC5mnazMuk8qUjPm7DmRKbe6w99uhhXz0G16nF7Mymz6T4kLNPnooE2zVGlJbAsGTmswDaCXKxMYTLIfv2sQR2Ytx80Jx3ETXtDrYwoZO7ux7EG3T6FkwPYm0GS2_oaDoiClCVfCFPUXM-HlDvdFWQUX-cE1mb72BVFMOIa629XHDeXGRpm8Ci9GSCafWxFe0zjVAVr8doy6iNDrfNFMBXaVtyv-OXombSMtQ" />
              <div className="absolute inset-0 bg-primary/20" />
            </div>
            <div className="rounded-xl overflow-hidden relative group">
              <img alt="Botany" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBmR59wjijz7RUvQkdGhuaNxwCpWYIluDOhr1xDXwkGzqJq9yy4qxRHXe5gmIw_lGCxjICrMOtNCIPTAYXVLUKZuon8LBsDeqWb-MCRbdrDt3h0Ijhj0WKHfvOuUF0qxhAKDIWKOR4B5fx-y0qQ46AvDIS-Px58vjEFLCm1BUs3Je3TNJ9cUqExtY1zP8_aFb1ZV-_4fAL7eOC9K-cjHo6Mm9KFY-wgWPcWMjIfBZX9jAuGxWRg_4Yc85ZlOGYelGzaKGmaWJhIPiM" />
              <div className="absolute inset-0 bg-primary/20" />
            </div>
          </div>
        </section>

        {/* Philosophy */}
        <section className="bg-surface-container-low rounded-xl p-12 md:p-24 overflow-hidden relative">
          <div className="max-w-4xl relative z-10">
            <span className="font-bold text-secondary tracking-widest uppercase block mb-6">Our Philosophy</span>
            <h2 className="font-[var(--font-headline)] text-4xl md:text-6xl text-primary leading-tight mb-8 italic">Ethical by nature, Aspirational by design.</h2>
            <p className="text-xl text-on-surface-variant leading-relaxed mb-12">We believe inspiration should never come at the cost of credit. Every image on Aura is attribution-first, linking directly back to the creators, artisans, and photographers who define our visual culture.</p>
            <div className="flex items-center gap-4 text-primary font-bold">
              <span className="w-12 h-px bg-primary" />
              <span>Read the Creator Manifesto</span>
            </div>
          </div>
          <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none">
            <span className="material-symbols-outlined text-primary" style={{ fontSize: "40rem", fontVariationSettings: "'FILL' 1" }}>eco</span>
          </div>
        </section>

        {/* Feed Preview */}
        <section className="space-y-12 pb-20">
          <div className="flex justify-between items-end">
            <div>
              <h2 className="font-[var(--font-headline)] text-4xl text-primary">The Feed</h2>
              <p className="text-on-surface-variant">Real-time highlights from the Aura community.</p>
            </div>
            <Link href="/explore" className="text-primary font-bold flex items-center gap-2 hover:translate-x-1 transition-transform">
              View Live Feed <span className="material-symbols-outlined">trending_flat</span>
            </Link>
          </div>
          <div className="columns-1 md:columns-2 lg:columns-4 gap-8 space-y-8">
            {feedItems.map((item) => (
              <Link href="/item/walnut-lounge-chair" key={item.title} className="break-inside-avoid rounded-lg overflow-hidden shadow-lg bg-white block hover:shadow-xl transition-shadow">
                <img alt={item.title} className="w-full" src={item.src} />
                <div className="p-4">
                  <p className="font-[var(--font-headline)] text-lg">{item.title}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
      <MobileNav />
    </>
  );
}
