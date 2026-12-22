
"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// ==========================================
// DYNAMIC PDF IMPORT
// ==========================================

const ResponsivePDF = dynamic(
  () => import("./ResponsivePDF"),
  {
    ssr: false,
    loading: () => (
      <div className="flex min-h-[250px] items-center justify-center bg-[#151515] text-[10px] uppercase tracking-[0.2em] text-white/40 sm:min-h-[350px]">
        Loading PDF Viewer...
      </div>
    ),
  }
);

// ==========================================
// TYPES
// ==========================================

interface BrandProject {
  id: number;
  title: string;
  category: string;
  year: string;
  pdf: string;
}

// ==========================================
// BRAND DATA
// ==========================================

const brands: BrandProject[] = [
  {
    id: 1,
    title: "Brand Identity 01",
    category: "Visual Identity",
    year: "2026",
    pdf: "/Brand.pdf",
  },
];

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function Brand() {
  const sectionRef = useRef<HTMLElement>(null);

  // ==========================================
  // GSAP SCROLL ANIMATIONS
  // ==========================================

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      const heading = section.querySelector(".brand-heading");

      const description = section.querySelector(
        ".brand-description"
      );

      const cards = gsap.utils.toArray<HTMLElement>(
        ".brand-card",
        section
      );

      if (reducedMotion) {
        gsap.set([heading, description, ...cards], {
          autoAlpha: 1,
          y: 0,
          scale: 1,
        });

        return;
      }

      // INTRO ANIMATION

      gsap
        .timeline({
          scrollTrigger: {
            trigger: section.querySelector(".brand-intro"),
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        })
        .fromTo(
          heading,
          {
            y: 70,
            autoAlpha: 0,
          },
          {
            y: 0,
            autoAlpha: 1,
            duration: 1.1,
            ease: "power4.out",
          }
        )
        .fromTo(
          description,
          {
            y: 25,
            autoAlpha: 0,
          },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.6"
        );

      // PDF REVEAL ANIMATION

      cards.forEach((card, index) => {
        const frame = card.querySelector(".brand-frame");

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: "top 82%",
            toggleActions: "play none none reverse",
          },
        });

        timeline.fromTo(
          card,
          {
            y: 90,
            autoAlpha: 0,
          },
          {
            y: 0,
            autoAlpha: 1,
            duration: 1.1,
            delay: index * 0.06,
            ease: "power4.out",
          }
        );

        if (frame) {
          timeline.fromTo(
            frame,
            {
              scale: 0.94,
            },
            {
              scale: 1,
              duration: 1.2,
              ease: "power3.out",
            },
            "-=0.8"
          );
        }
      });
    }, section);

    return () => ctx.revert();
  }, []);

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <section
      ref={sectionRef}
      className="
        relative
        w-full
        overflow-hidden
        px-5
        text-white
        sm:px-8
        md:px-10
        lg:px-[8%]
        xl:px-[10%]
        2xl:px-[12%]
      "
    >
      <div className="mx-auto w-full max-w-[1800px]">

        {/* INTRO */}

        <div className="brand-intro flex min-h-[75svh] flex-col items-center justify-center py-24 text-center sm:min-h-[85svh] lg:min-h-screen">
          <div className="w-full overflow-hidden">
            <h1
              style={{ fontFamily: "'Qualy', cursive" }}
              className="
                brand-heading
                mx-auto
                text-[clamp(2.5rem,7vw,6rem)]
                font-medium
                uppercase
                leading-[0.95]
                tracking-[-0.065em]
              "
            >
              Brand Identity
            </h1>
          </div>

          <p className="brand-description mx-auto mt-7 max-w-[440px] text-[10px] font-medium uppercase leading-[1.7] text-white/60 sm:text-[11px] md:text-xs">
            A collection of brand identities, visual concepts,
            creative directions and design explorations.
          </p>
        </div>

        {/* BRAND PDF SHOWCASE */}

        <div className="mx-auto w-full max-w-[1250px] px-3 pb-28 sm:px-6 md:px-8 lg:px-10 lg:pb-40">

          {brands.map((brand, index) => (
            <article
              key={brand.id}
              className="brand-card flex flex-col items-center"
            >
              {/* BRAND INFORMATION */}

              <div className="mb-8 flex w-full items-end justify-between gap-4 sm:mb-10">
                <div>
                  <p className="mb-2 text-[9px] uppercase tracking-[0.2em] text-white/35">
                    Brand / {String(index + 1).padStart(2, "0")}
                  </p>

                  <h2 className="text-lg font-medium tracking-tight sm:text-xl">
                    {brand.title}
                  </h2>

                  <p className="mt-1 text-[9px] uppercase tracking-[0.18em] text-white/40">
                    {brand.category}
                  </p>
                </div>

                <span className="text-[10px] tracking-widest text-white/40">
                  {brand.year}
                </span>
              </div>

              {/* RESPONSIVE PDF FRAME */}

              <div
                className="
                  brand-frame
                  relative
                  mx-auto
                  w-full
                  overflow-hidden
                  bg-[#151515]
                  shadow-[0_25px_100px_rgba(0,0,0,0.35)]
                  ring-1
                  ring-white/10
                "
              >
                <ResponsivePDF pdf={brand.pdf} />
              </div>

              {/* BRAND FOOTER */}

              <div className="mt-5 flex w-full items-center justify-between pt-4">
                <span className="text-[8px] uppercase tracking-[0.2em] text-white/35 sm:text-[9px]">
                  Visual Identity / Portfolio
                </span>

                <span className="text-[8px] uppercase tracking-[0.2em] text-white/35 sm:text-[9px]">
                  Brand Collection
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* FOOTER */}

        <div className="flex flex-col justify-between gap-2 py-5 text-[8px] uppercase tracking-[0.2em] text-white/30 sm:flex-row sm:items-center sm:text-[9px]">
          <span>Creative Direction / Branding</span>
          <span>Brand Collection / 01</span>
        </div>
      </div>
    </section>
  );
}
