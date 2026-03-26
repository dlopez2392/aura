"use client";

import { useState } from "react";
import Link from "next/link";
import Footer from "@/components/Footer";

const interests = [
  {
    label: "Woodworking",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuATWMjkclUF52lYGuX-nk9o8uoNVDYGF3OlIozVHir9u4iOaZLZLH_tnKZPiU9LcilIjjldhPFt0zCm8kLSm4TcPzYAxV6GxVVVtJt0ypfxO101hzglj0ECRn5CxShQ5PAw-GdHS8z_5TzY-Av1Hqn1Tfuhcq_gW1pWBOyw1d8VPVQIiyKbThmo7PHw1VC2gdc43ftmVfdmiiEj9AerPXtt3Ll7VxllysMDLqQHaqp9OuSAFHwW253dbGRP_7L677DVlUdUOaYZuwk",
  },
  {
    label: "Minimalist Decor",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDCJ4LjgDvCrZZNuREYP8DinRAtAjwRsI2rhDhhDo3-Utn5WPLqxil_uVzE4UgnbLvYvzr2qi6jZxbhPHNSwm2JrTLON0j-GJjGcAjnqGhDJ0NCTBDV4qq15CA3DNSpD-NpGUw43OFMMxTxkQBd4q53L7Fd8zW3sFzKzhOElQzW5tmQsEBNVoBWgR6skE2tRKo2MYUTnhMp-bqKaesbqM6PNNXB4VTDCQ_NFtLLsMYJm0W8-Kv27EJTQirVtuksyewe0chm_VYssVw",
  },
  {
    label: "Handmade Jewelry",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBp1C30hOVxrf5MAhQ9s_j3KGG5ALb_Y8Jwk3wNi1-bMvkaA2jBGC3QwPosFQwcJu-GPPtf0UXgbACgRI4byloFoK4Yt-E7ACidOLt-l22_wvjh_UKr5MkCTsN1bFxY1T5NLYWjs-dcSYgOrUvetIkw_I0YsOQ7s7NPj9RC7kgMK_kKHhAVC1NwfGkZhkAjR_d0v3Zkczty8ndUXz3XKTbfPIgbSHYb3Ew-oPpBk61Z8QCn33z2lnizcxnL4DNwqflyH2OKZOQoqlc",
  },
  {
    label: "Art Photography",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCDorLXDoDGDNJndK9zJZKE1Y18-LhwEpfk6OYq4AqADtLQKNO_zhVfyObYcd6ZFa16e5nSeD5dPrRUZo7Uwg6oLx3rr46f-cl3DWioac2fphULl1UEi7zKTv5bPuppfmLeJsOmkCgH8ouyJwpKNYAkEV85NWYufuNpFNHTgbpawXgveScdd52pCD9wC7ngygRX-IUA5m5WiuBkAOZ_F16kQ99D0ES10Ccq_szqxeaWQa421zhDjA33Kg4TnBW8jfq94b-V_u_0608",
  },
  {
    label: "Fashion Details",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAVmw2Ei1AThakjGNGNyqMJx2w4raJdMTbGt87KaFHif2Hoc1c_ioH2xzkjvgi-2hoY8BBCH6j61vZUeh08czFanRITmzbyhxydPXFIpBMtrGpb9FNkij72Ms7ZNnUCTkGGo-S1JcP9CeuvO3d4QnIyn8J8hYOeD9Qrdl6MmoMfdLgSGJRjOE7vQU73UM3BBDTyV_IbEdF0--BppAiJGmYVkKIwIzifwGnIevkdcBFNkHizk7vHjsIbEDHD0lQdlcx-JIp0EPjzIJM",
  },
  {
    label: "DIY Crafts",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCpbQKijpiFvJSnW93vs0iaYsVywPgFKSgSfGxzuz_M7Cyp-WlOZx7JoKq4R-Y1wFlQ3wxm3LYqpSInxUWeBB-B14hHE9sGD_gE1-vGpTftIyMKQJy03BcN-SyCwG1jZk069kuOWRf5qW2wDZ6WaEdaELlAThYoj5gV4Va8X38jptumBwh4PxPjrytQN256vvnEh2v0vAd0S5KY0mzO1zkfDv_WBfwBIrMix1qyI4Iz8Ulo3jW3n10qPmuMmtvlqz7Qgn9DF_2huNI",
  },
];

export default function OnboardingPage() {
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const minRequired = 5;
  const remaining = Math.max(0, minRequired - selected.size);

  const toggle = (label: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(label)) next.delete(label);
      else next.add(label);
      return next;
    });
  };

  return (
    <>
      {/* Progress Nav */}
      <nav className="sticky top-0 w-full z-50 bg-surface/70 backdrop-blur-xl px-8 py-6">
        <div className="max-w-7xl mx-auto flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <span className="font-[var(--font-headline)] italic text-2xl text-primary">
              Aura
            </span>
            <span className="text-on-surface-variant uppercase tracking-widest text-xs">
              Step {Math.min(selected.size + 1, 4)} of 4
            </span>
          </div>
          <div className="w-full h-1 bg-surface-container-highest rounded-full overflow-hidden">
            <div
              className="h-full bg-secondary rounded-full transition-all duration-500"
              style={{
                width: `${Math.min((selected.size / minRequired) * 100, 100)}%`,
              }}
            />
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-8 py-16 min-h-screen">
        <header className="mb-16 max-w-2xl">
          <h1
            className="font-[var(--font-headline)] text-primary leading-tight mb-4"
            style={{ fontSize: "3.5rem" }}
          >
            What Inspires You?
          </h1>
          <p className="text-on-surface-variant text-lg leading-relaxed">
            Select at least {minRequired} interests to help us curate your
            digital monograph. Every choice shapes your unique aesthetic
            landscape.
          </p>
        </header>

        {/* Category Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {interests.map((item) => {
            const isSelected = selected.has(item.label);
            return (
              <div
                key={item.label}
                onClick={() => toggle(item.label)}
                className={`group relative cursor-pointer overflow-hidden rounded-xl editorial-shadow transition-all duration-300 hover:scale-[1.02] ${
                  isSelected ? "ring-4 ring-secondary scale-[1.02]" : ""
                }`}
              >
                <div className="aspect-[4/5] w-full overflow-hidden">
                  <img
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    src={item.src}
                    alt={item.label}
                  />
                </div>
                <div
                  className={`absolute inset-0 ${
                    isSelected
                      ? "bg-secondary/20"
                      : "bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-60"
                  }`}
                />
                <div className="absolute bottom-0 left-0 p-8 w-full flex justify-between items-end">
                  <h3 className="text-white font-[var(--font-headline)] text-2xl">
                    {item.label}
                  </h3>
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-transform ${
                      isSelected
                        ? "bg-secondary text-white shadow-lg"
                        : "border-2 border-white/50 bg-white/10 backdrop-blur-sm group-active:scale-90"
                    }`}
                  >
                    <span
                      className="material-symbols-outlined text-white"
                      style={
                        isSelected
                          ? { fontVariationSettings: "'FILL' 1" }
                          : undefined
                      }
                    >
                      {isSelected ? "check" : "add"}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-24 flex flex-col items-center gap-6">
          <Link
            href={remaining === 0 ? "/explore" : "#"}
            className={`gradient-button text-white px-12 py-5 rounded-full font-bold text-sm tracking-[0.2em] uppercase shadow-xl transition-all duration-300 active:scale-95 ${
              remaining > 0
                ? "opacity-50 grayscale cursor-not-allowed"
                : "hover:scale-105"
            }`}
            onClick={(e) => remaining > 0 && e.preventDefault()}
          >
            Continue
          </Link>
          {remaining > 0 && (
            <p className="text-xs text-on-surface-variant uppercase tracking-widest">
              Please select{" "}
              <span className="text-secondary font-bold">{remaining} more</span>{" "}
              to proceed
            </p>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
