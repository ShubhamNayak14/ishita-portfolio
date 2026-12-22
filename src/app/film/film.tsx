"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// ==========================================
// TYPES
// ==========================================

interface FilmProject {
  id: number;
  title: string;
  category: string;
  year: string;
  driveId: string;
}

// ==========================================
// GOOGLE DRIVE HELPER
// ==========================================

const getDriveFileId = (value: string): string => {
  const input = value.trim();

  const match = input.match(
    /(?:\/file\/d\/|[?&]id=)([^/?&]+)/
  );

  return match ? match[1] : input;
};

const getDrivePreviewUrl = (value: string): string => {
  const fileId = getDriveFileId(value);

  return `https://drive.google.com/file/d/${fileId}/preview`;
};

// ==========================================
// FILM DATA
// ==========================================

const films: FilmProject[] = [
  {
    id: 1,
    title: "Film Project 01",
    category: "Cinematic Film",
    year: "2026",
    driveId:
      "https://drive.google.com/file/d/1XJzDhmSnbfBj2zW703PlfwDwyJQRlWoE/view?usp=drive_link",
  },
];

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function Film() {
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
      const heading = section.querySelector(".film-heading");
      const description = section.querySelector(
        ".film-description"
      );

      const cards = gsap.utils.toArray<HTMLElement>(
        ".film-card",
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
            trigger: section.querySelector(".film-intro"),
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        })
        .fromTo(
          heading,
          {
            y: 60,
            autoAlpha: 0,
          },
          {
            y: 0,
            autoAlpha: 1,
            duration: 1,
            ease: "power4.out",
          }
        )
        .fromTo(
          description,
          {
            y: 20,
            autoAlpha: 0,
          },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.5"
        );

      // FILM CARD REVEAL

      cards.forEach((card) => {
        gsap.fromTo(
          card,
          {
            y: 60,
            autoAlpha: 0,
          },
          {
            y: 0,
            autoAlpha: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 88%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }, section);

    return () => {
      ctx.revert();
    };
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
        px-4
        text-white
        sm:px-6
        md:px-8
        lg:px-12
        xl:px-[5.5%]
      "
    >
      <div className="mx-auto w-full max-w-[1800px]">

        {/* INTRO */}

        <div
          className="
            film-intro
            flex
            min-h-[65svh]
            flex-col
            items-center
            justify-center
            py-20
            text-center
            sm:min-h-[72svh]
            sm:py-24
            md:min-h-[78svh]
            md:py-28
            lg:min-h-screen
            lg:py-32
          "
        >
          <div className="w-full overflow-hidden">
            <h1
              style={{ fontFamily: "'Qualy', cursive" }}
              className="
                film-heading
                mx-auto
                text-[clamp(2.8rem,12vw,6rem)]
                font-medium
                uppercase
                leading-[0.95]
                tracking-[-0.065em]
                sm:text-[clamp(4rem,9vw,7rem)]
                md:text-[clamp(5rem,8vw,8rem)]
                lg:text-[clamp(6rem,7vw,9rem)]
              "
            >
              Films
            </h1>
          </div>

          <p
            className="
              film-description
              mx-auto
              mt-5
              max-w-[300px]
              text-[9px]
              font-medium
              uppercase
              leading-[1.8]
              tracking-[0.08em]
              text-white/60
              sm:mt-7
              sm:max-w-[390px]
              sm:text-[10px]
              md:max-w-[460px]
              md:text-[11px]
              lg:text-xs
            "
          >
            A collection of cinematic films, visual storytelling,
            creative direction and motion pictures.
          </p>
        </div>

        {/* FILM SHOWCASE */}

        <div
          className="
            mx-auto
            w-full
            max-w-[1550px]
            pb-20
            sm:pb-24
            md:pb-32
            lg:pb-40
          "
        >
          {films.map((film, index) => (
            <article
              key={film.id}
              className="
                film-card
                flex
                w-full
                flex-col
                items-center
              "
            >
              {/* FILM INFORMATION */}

              <div
                className="
                  mb-4
                  flex
                  w-full
                  flex-col
                  items-start
                  gap-3
                  sm:mb-6
                  sm:flex-row
                  sm:items-end
                  sm:justify-between
                  md:mb-8
                "
              >
                <div className="min-w-0">
                  <p
                    className="
                      mb-2
                      text-[8px]
                      uppercase
                      tracking-[0.18em]
                      text-white/35
                      sm:text-[9px]
                      md:text-[10px]
                    "
                  >
                    Motion Pictures /{" "}
                    {String(index + 1).padStart(2, "0")}
                  </p>

                  <h2
                    className="
                      text-base
                      font-medium
                      tracking-tight
                      sm:text-lg
                      md:text-xl
                      lg:text-2xl
                    "
                  >
                    {film.title}
                  </h2>

                  <p
                    className="
                      mt-1
                      text-[8px]
                      uppercase
                      tracking-[0.15em]
                      text-white/40
                      sm:text-[9px]
                      md:text-[10px]
                    "
                  >
                    {film.category}
                  </p>
                </div>

                <span className="text-[9px] tracking-widest text-white/40 sm:text-[10px] md:text-xs">
                  {film.year}
                </span>
              </div>

              {/* GOOGLE DRIVE VIDEO PLAYER */}

              <div
                className="
                  film-frame
                  relative
                  isolate
                  w-full
                  aspect-video
                  overflow-hidden
                  bg-black
                  ring-1
                  ring-white/10
                  shadow-[0_20px_70px_rgba(0,0,0,0.35)]
                "
              >
                <iframe
                  src={getDrivePreviewUrl(film.driveId)}
                  title={film.title}
                  className="
                    absolute
                    left-0
                    top-0
                    h-full
                    w-full
                    border-0
                    bg-black
                  "
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                  loading="eager"
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>

              {/* FILM FOOTER */}

              <div
                className="
                  mt-4
                  flex
                  w-full
                  flex-col
                  gap-2
                  border-t
                  border-white/10
                  pt-3
                  sm:mt-5
                  sm:flex-row
                  sm:items-center
                  sm:justify-between
                  sm:pt-4
                "
              >
                <span className="text-[8px] uppercase tracking-[0.16em] text-white/35 sm:text-[9px]">
                  Film Production / Portfolio
                </span>

                <span className="text-[8px] uppercase tracking-[0.16em] text-white/35 sm:text-[9px]">
                  16:9 Cinematic Format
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
            gap-3
            border-t
            border-white/10
            py-5
            text-[8px]
            uppercase
            tracking-[0.16em]
            text-white/30
            sm:flex-row
            sm:items-center
            sm:text-[9px]
            md:py-7
          "
        >
          <span>Creative Direction / Cinematography</span>
          <span>Film Collection / 01</span>
        </div>

      </div>
    </section>
  );
}