
"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface Project {
  id: number;
  title: string;
  category: string;
  type: "image" | "video";
  src: string;
  layout: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: "Art & Craft",
    category: "Creative Photography",
    type: "image",
    src: "/image/projects/art/img-1.jpg",
    layout:
      "md:col-start-1 md:col-span-4 md:row-start-1 md:row-span-5",
  },
  {
    id: 2,
    title: "Portraits",
    category: "Portrait Photography",
    type: "image",
    src: "/image/projects/portraits/img-7.jpg",

    layout:
      "md:col-start-5 md:col-span-8 md:row-start-1 md:row-span-7",
  },
  {
    id: 3,
    title: "Design",
    category: "Creative Desin",
    type: "image",
    src: "/Brand.jpg",
    layout:
      "md:col-start-1 md:col-span-5 md:row-start-9 md:row-span-12",
  },
  {
    
        id: 4,
    title: "Brand",
    category: "Brand Logo",
    type: "image",
    src: "/image/brandlogo.jpg",
    layout:
      "md:col-start-6 md:col-span-6 md:row-start-9 md:row-span-8",
  },
  {
    id: 5,
  title: "Portraits",
    category: "Portrait Photography",
    type: "image",
    src: "/image/projects/portraits/img-1.jpg",
    layout:
      "md:col-start-1 md:col-span-12 md:row-start-23 md:row-span-12",
  },
  // {
  //   id: 6,
  //   title: "Portraits",
  //   category: "Portrait Photography",
  //   type: "image",
  //   src: "/image/projects/portraits/img-7.jpg",
  //   layout:
  //     "md:col-start-1 md:col-span-8 md:row-start-36 md:row-span-7",
  // },
  // {
  //   id: 7,
  //    title: "Nature",
  //   category: "Nature Photography",
  //   type: "image",
  //   src: "/image/projects/nature/img-3.jpg",
  //   layout:
  //     "md:col-start-9 md:col-span-4 md:row-start-36 md:row-span-7",
  // },
];

export default function WorkShowcase() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      const heading = section.querySelector(".work-heading");

      if (reducedMotion) {
        gsap.set(
          [heading, ...gsap.utils.toArray(".work-card", section)],
          { autoAlpha: 1, y: 0 }
        );
        return;
      }

      // Heading reveal
      if (heading) {
        gsap.fromTo(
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
            scrollTrigger: {
              trigger: heading,
              start: "top 90%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      // Individual card reveal
      const cards = gsap.utils.toArray<HTMLElement>(
        ".work-card",
        section
      );

      cards.forEach((card, index) => {
        const media = card.querySelector(".project-image");

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
        });

        timeline.fromTo(
          card,
          {
            y: 60,
            autoAlpha: 0,
          },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.9,
            delay: index * 0.08,
            ease: "power3.out",
          }
        );

        if (media) {
          timeline.fromTo(
            media,
            {
              scale: 1.12,
            },
            {
              scale: 1,
              duration: 1.2,
              ease: "power3.out",
            },
            "-=0.7"
          );
        }
      });
    }, section);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="
        relative
        w-full
        overflow-hidden
        px-5
        py-20
        text-white
        sm:px-8
        sm:py-24
        md:px-10
        md:py-28
        lg:px-[5.5%]
        lg:py-32
      "
    >
      <div className="mx-auto w-full max-w-[1800px]">

        {/* HEADING */}

      <div className="mb-12 overflow-hidden sm:mb-16 lg:mb-20">
  <h2
    style={{ fontFamily: "'Qualy', cursive" }}
    className="
      work-heading
      text-center
      text-[clamp(1.7rem,4.5vw,4.5rem)]
      font-medium
      uppercase
      leading-[0.95]
      tracking-[-0.055em]
    "
  >
    Small Highlight of My Work
  </h2>
</div>

        {/* FIVE GALLERY CARDS */}

        <div
          className="
            gallery-grid
            grid
            grid-cols-1
            gap-y-12
            sm:grid-cols-2
            sm:gap-x-5
            sm:gap-y-14
            md:grid-cols-12
            md:grid-flow-row
            md:auto-rows-[35px]
            md:gap-x-6
            md:gap-y-4
            lg:auto-rows-[42px]
            lg:gap-x-8
            lg:gap-y-5
          "
        >
          {projects.map((project) => (
            <article
              key={project.id}
              className={`
                work-card
                group
                relative
                min-w-0
                overflow-hidden
                bg-neutral-900
                ${project.layout}
              `}
            >
              {/* MEDIA CONTAINER */}

              <div
                className="
                  relative
                  block
                  aspect-[4/3]
                  min-h-[250px]
                  w-full
                  overflow-hidden
                  sm:aspect-[5/4]
                  md:aspect-auto
                  md:h-full
                  md:min-h-0
                "
              >
                {project.type === "video" ? (
                  <video
                    src={project.src}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    controls={false}
                    aria-label={`${project.title} video preview`}
                    className="
                      project-image
                      absolute
                      inset-0
                      h-full
                      w-full
                      object-cover
                      object-center
                      transition-transform
                      duration-700
                      ease-out
                      group-hover:scale-[1.05]
                    "
                  />
                ) : (
                  <img
                    src={project.src}
                    alt={`${project.title} photography`}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className="
                      project-image
                      absolute
                      inset-0
                      h-full
                      w-full
                      object-cover
                      object-center
                      transition-transform
                      duration-700
                      ease-out
                      group-hover:scale-[1.05]
                    "
                  />
                )}

                {/* IMAGE OVERLAY */}

                <div
                  className="
                    pointer-events-none
                    absolute
                    inset-0
                    bg-gradient-to-t
                    from-black/65
                    via-transparent
                    to-transparent
                    opacity-0
                    transition-opacity
                    duration-500
                    group-hover:opacity-100
                  "
                />

                {/* PROJECT DETAILS */}

                <div
                  className="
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
                  "
                >
                  <h3 className="text-sm font-medium text-white sm:text-base">
                    {project.title}
                  </h3>

                  <p className="mt-1 text-[9px] uppercase tracking-widest text-white/70">
                    {project.category}
                  </p>
                </div>

                {/* VIDEO LABEL */}

                {project.type === "video" && (
                  <div
                    className="
                      pointer-events-none
                      absolute
                      right-4
                      top-4
                      z-10
                      rounded-full
                      bg-black/50
                      px-3
                      py-1.5
                      text-[9px]
                      uppercase
                      tracking-widest
                      text-white
                      backdrop-blur-sm
                    "
                  >
                    Reel
                  </div>
                )}
              </div>

              {/* CARD CAPTION */}

              <div className="flex items-start justify-between gap-3 pt-3 sm:pt-4">
                <h3 className="text-base font-medium tracking-tight sm:text-lg lg:text-xl">
                  {project.title}
                </h3>

                <span className="pt-1 text-[9px] font-medium uppercase tracking-wider text-neutral-500 sm:text-[10px]">
                  {project.category}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
