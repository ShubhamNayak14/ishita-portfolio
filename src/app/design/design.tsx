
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
  () => import("../brand/ResponsivePDF"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full min-h-[250px] items-center justify-center bg-[#151515] text-[10px] uppercase tracking-[0.2em] text-white/40">
        Loading PDF Viewer...
      </div>
    ),
  }
);

// ==========================================
// TYPES
// ==========================================

interface DesignProject {
  id: number;
  title: string;
  category: string;
  year: string;
  pdf: string;
}

// ==========================================
// DESIGN DATA
// ==========================================

const designs: DesignProject[] = [
  {
    id: 1,
    title: "Design Project 01",
    category: "Visual Design",
    year: "2026",
    pdf: "/cover.pdf",
  },
];

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function Design() {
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
      const heading = section.querySelector(".design-heading");

      const description = section.querySelector(
        ".design-description"
      );

      const cards = gsap.utils.toArray<HTMLElement>(
        ".design-card",
        section
      );

      if (reducedMotion) {
        gsap.set(
          [heading, description, ...cards],
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
          }
        );

        return;
      }

      // INTRO ANIMATION

      gsap
        .timeline({
          scrollTrigger: {
            trigger: section.querySelector(".design-intro"),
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

      cards.forEach((card) => {
        const frame = card.querySelector(".design-frame");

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
        lg:px-[5.5%]
      "
    >
      <div className="mx-auto w-full max-w-[1800px]">

        {/* INTRO */}

        <div className="design-intro flex min-h-[75svh] flex-col items-center justify-center py-24 text-center sm:min-h-[85svh] lg:min-h-screen">
          <div className="w-full overflow-hidden">
            <h1
              style={{ fontFamily: "'Qualy', cursive" }}
              className="
                design-heading
                mx-auto
                text-[clamp(2.5rem,7vw,6rem)]
                font-medium
                uppercase
                leading-[0.95]
                tracking-[-0.065em]
              "
            >
              Design
            </h1>
          </div>

          <p className="design-description mx-auto mt-7 max-w-[440px] text-[10px] font-medium uppercase leading-[1.7] text-white/60 sm:text-[11px] md:text-xs">
            A collection of visual concepts, creative layouts
            and design explorations.
          </p>
        </div>

        {/* ======================================
            PDF DESIGN SHOWCASE
        ====================================== */}

        <div className="mx-auto w-full max-w-[1550px] pb-28 lg:pb-40">

          {designs.map((design, index) => (
            <article
              key={design.id}
              className="design-card flex flex-col items-center"
            >
              {/* DESIGN INFORMATION */}

              <div className="mb-8 flex w-full max-w-[520px] items-end justify-between gap-4 sm:mb-10">
                <div>
                  <p className="mb-2 text-[9px] uppercase tracking-[0.2em] text-white/35">
                    Design / {String(index + 1).padStart(2, "0")}
                  </p>

                  <h2 className="text-lg font-medium tracking-tight sm:text-xl">
                    {design.title}
                  </h2>

                  <p className="mt-1 text-[9px] uppercase tracking-[0.18em] text-white/40">
                    {design.category}
                  </p>
                </div>

                <span className="text-[10px] tracking-widest text-white/40">
                  {design.year}
                </span>
              </div>

              {/* 9:14 PDF FRAME */}

              <div
                className="
                  design-frame
                  relative
                  mx-auto
                  w-full
                  max-w-[520px]
                  aspect-[9/14]
                  overflow-hidden
                  bg-[#151515]
                  shadow-[0_25px_100px_rgba(0,0,0,0.35)]
                  ring-1
                  ring-white/10
                "
              >
                <ResponsivePDF pdf={design.pdf} />
              </div>

              {/* DESIGN FOOTER */}

              <div className="mt-5 flex w-full max-w-[520px] items-center justify-between pt-4">
                <span className="text-[8px] uppercase tracking-[0.2em] text-white/35 sm:text-[9px]">
                  Visual Design / Portfolio
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* FOOTER */}

        <div className="flex flex-col justify-between gap-2 py-5 text-[8px] uppercase tracking-[0.2em] text-white/30 sm:flex-row sm:items-center sm:text-[9px]">
          <span>Creative Direction / Design</span>
          <span>Design Collection / 01</span>
        </div>
      </div>
    </section>
  );
}
