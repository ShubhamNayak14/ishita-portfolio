
"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CustomCursor from "@/components/CustomCursor";

gsap.registerPlugin(ScrollTrigger);

// ==========================================
// TYPES
// ==========================================

interface VideoProject {
  id: number;
  title: string;
  category: string;
  video: string;
}

// ==========================================
// VIDEO DATA
// ==========================================

const videos: VideoProject[] = [
  {
    id: 1,
    title: "Creative Reel 01",
    category: "Cinematic Reel",
    video: "/image/projects/reels/mp2.mp4",
  },
  {
    id: 2,
    title: "Visual Story 02",
    category: "Creative Editing",
     video: "/image/projects/reels/mp4.mp4",
  },


  {
    id: 3,
    title: "Motion Edit 03",
    category: "Video Production",
  video: "/image/projects/reels/mp5.mp4",
  },
  {
    id: 4,
    title: "Reel Creation 04",
    category: "Social Media Reel",
  video: "/image/projects/reels/mp3.mp4",
  },  {
      id: 5,
    title: "Visual Story 05",
    category: "Creative Production",
   video: "/image/projects/reels/mp1.mp4",
  },
];

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function InShot() {
  const sectionRef = useRef<HTMLElement>(null);

  // ==========================================
  // GSAP ANIMATIONS
  // ==========================================

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      const heading = section.querySelector(".inshot-heading");
      const description = section.querySelector(
        ".inshot-description"
      );

      const cards = gsap.utils.toArray<HTMLElement>(
        ".inshot-card",
        section
      );

      if (reducedMotion) {
        gsap.set(
          [heading, description, ...cards],
          {
            autoAlpha: 1,
            y: 0,
          }
        );

        return;
      }

      // INTRO ANIMATION

      gsap
        .timeline({
          scrollTrigger: {
            trigger: section.querySelector(".inshot-intro"),
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        })
        .fromTo(
          heading,
          {
            y: 80,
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

      // VIDEO CARD ANIMATIONS

      cards.forEach((card, index) => {
        const media = card.querySelector(".inshot-video");
        const details = card.querySelector(".inshot-details");

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        });

        timeline.fromTo(
          card,
          {
            y: 65,
            autoAlpha: 0,
          },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.9,
            delay: index * 0.04,
            ease: "power4.out",
          }
        );

        if (media) {
          timeline.fromTo(
            media,
            {
              scale: 1.1,
            },
            {
              scale: 1,
              duration: 1.3,
              ease: "power3.out",
            },
            "-=0.7"
          );
        }

        if (details) {
          timeline.fromTo(
            details,
            {
              y: 15,
              autoAlpha: 0,
            },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.6,
              ease: "power3.out",
            },
            "-=0.5"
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
      <CustomCursor />
      <div className="mx-auto w-full max-w-[1800px]">

        {/* INTRO */}

        <div className="inshot-intro flex min-h-[85svh] flex-col items-center justify-center py-24 text-center sm:min-h-[90svh] lg:min-h-screen">
          <div className="w-full overflow-hidden">
            <h1
              style={{ fontFamily: "'Qualy', cursive" }}
              className="
                inshot-heading
                mx-auto
                w-full
                text-center
                text-[clamp(2rem,5.5vw,5.5rem)]
                font-medium
                leading-[0.95]
                tracking-[-0.065em]
              "
            >
              InShot
            </h1>
          </div>

          <p className="inshot-description mx-auto mt-7 max-w-[420px] text-center text-[10px] font-medium uppercase leading-[1.6] text-white/85 sm:mt-8 sm:text-[11px] md:max-w-[480px] md:text-xs">
            A collection of creative reels, cinematic edits,
            motion visuals and video storytelling.
          </p>
        </div>

        {/* ======================================
            FIVE VIDEO CARDS
        ====================================== */}

        <div
          className="
            inshot-grid
            mx-auto
            grid
            w-[92%]
            max-w-[1550px]
            grid-cols-1
            items-start
            gap-y-12
            pb-28

            md:grid-cols-12
            md:gap-x-6
            md:gap-y-20

            lg:gap-x-9
            lg:gap-y-24
            lg:pb-40
          "
        >
          {videos.map((video, index) => (
            <article
              key={video.id}
              className={`
                inshot-card
                group
                relative
                flex
                min-w-0
                flex-col
                overflow-hidden

                ${
                  index === 0
                    ? "md:col-start-1 md:col-span-6"
                    : ""
                }

                ${
                  index === 1
                    ? "md:col-start-7 md:col-span-6 md:mt-24"
                    : ""
                }

                ${
                  index === 2
                    ? "md:col-start-2 md:col-span-4"
                    : ""
                }

                ${
                  index === 3
                    ? "md:col-start-8 md:col-span-4 md:mt-24"
                    : ""
                }

                ${
                  index === 4
                    ? "md:col-start-2 md:col-span-10"
                    : ""
                }
              `}
            >
              {/* VIDEO FRAME */}

              <div
                className={`
                  relative
                  w-full
                  overflow-hidden
                  bg-neutral-900

                  ${
                    index === 2 || index === 3
                      ? "aspect-[4/5]"
                      : index === 4
                        ? "aspect-[16/9] md:aspect-[16/6]"
                        : "aspect-[16/9]"
                  }
                `}
              >
                {/* VIDEO ONLY */}

                <video
                  src={video.video}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  controls={false}
                  disablePictureInPicture
                  aria-label={video.title}
                  className="
                    inshot-video
                    absolute
                    inset-0
                    h-full
                    w-full
                    object-cover
                    object-center
                    transition-transform
                    duration-700
                    ease-out
                    group-hover:scale-[1.04]
                  "
                />

                {/* DARK OVERLAY */}

                <div
                  className="
                    pointer-events-none
                    absolute
                    inset-0
                    bg-gradient-to-t
                    from-black/70
                    via-transparent
                    to-black/10
                    opacity-60
                    transition-opacity
                    duration-500
                    group-hover:opacity-100
                  "
                />

                {/* VIDEO NUMBER */}

                <span className="absolute left-4 top-4 z-10 text-[9px] uppercase tracking-[0.2em] text-white/80 sm:left-5 sm:top-5">
                  Video / {String(index + 1).padStart(2, "0")}
                </span>

                {/* VIDEO CATEGORY LABEL */}

                <span className="absolute right-4 top-4 z-10 rounded-full border border-white/20 bg-black/40 px-3 py-1 text-[8px] uppercase tracking-widest text-white/80 backdrop-blur-sm sm:right-5 sm:top-5">
                  Motion
                </span>

                {/* VIDEO DETAILS */}

                <div
                  className="
                    inshot-details
                    pointer-events-none
                    absolute
                    bottom-4
                    left-4
                    z-10
                    translate-y-3
                    opacity-0
                    transition-all
                    duration-500
                    group-hover:translate-y-0
                    group-hover:opacity-100
                    sm:bottom-6
                    sm:left-6
                  "
                >
                  <h3 className="text-base font-medium text-white sm:text-lg md:text-xl">
                    {video.title}
                  </h3>

                  <p className="mt-1 text-[9px] uppercase tracking-widest text-white/70 sm:text-[10px]">
                    {video.category}
                  </p>
                </div>
              </div>

              {/* CARD CAPTION */}

              <div className="flex shrink-0 items-start justify-between gap-3 pt-3 sm:pt-4">
                <h2 className="text-base font-medium tracking-tight sm:text-lg lg:text-xl">
                  {video.title}
                </h2>

                <span className="pt-1 text-[9px] font-medium uppercase tracking-wider text-neutral-500 sm:text-[10px]">
                  {video.category}
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* FOOTER */}

        <div
          className="
            flex
            flex-col
            justify-between
            gap-2

            py-5
            text-[8px]
            uppercase
            tracking-[0.2em]
            text-white/30
            sm:flex-row
            sm:items-center
            sm:text-[9px]
          "
        >
          <span>Motion / Video Production</span>
          <span>InShot / Creative Collection</span>
        </div>
      </div>
    </section>
  );
}
