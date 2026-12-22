
"use client";

import {
  useEffect,
  useRef,
  useState,
  type WheelEvent,
  type TouchEvent,
} from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// ==========================================
// TYPES
// ==========================================

interface Project {
  id: number;
  title: string;
  category: string;
  type?: "image" | "video";
  images: string[];
  layout: string;
}

// ==========================================
// HELPERS
// ==========================================

const isVideoFile = (src: string) =>
  /\.(mp4|webm|mov|ogg)$/i.test(src);

// ==========================================
// PROJECT DATA
// ==========================================

const projects: Project[] = [
  {
    id: 1,
    title: "Art & Craft",
    category: "Creative Photography",
    type: "image",
    images: [
      "/image/projects/art/img-1.jpg",
      "/image/projects/art/img-2.jpg",
      "/image/projects/art/img-3.jpg",
      "/image/projects/art/img-4.jpg",
      "/image/projects/art/img-5.jpg",
      "/image/projects/art/img-6.jpg",
      "/image/projects/art/img-7.jpg",
    ],
    layout:
      "md:col-start-1 md:col-span-4 md:row-start-1 md:row-span-5",
  },
  {
    id: 2,
    title: "Nature",
    category: "Nature Photography",
    type: "image",
    images: [
      "/image/projects/nature/img-1.jpg",
      "/image/projects/nature/img-2.jpg",
      "/image/projects/nature/img-3.jpg",
    ],
    layout:
      "md:col-start-5 md:col-span-8 md:row-start-1 md:row-span-7",
  },
  {
    id: 3,
    title: "Portraits",
    category: "Portrait Photography",
    type: "image",
    images: [
      "/image/projects/portraits/img-1.jpg",
      "/image/projects/portraits/img-2.jpg",
      "/image/projects/portraits/img-3.jpg",
      "/image/projects/portraits/img-4.jpg",
      "/image/projects/portraits/img-5.jpg",
      "/image/projects/portraits/img-6.jpg",
      "/image/projects/portraits/img-7.jpg",
    ],
    layout:
      "md:col-start-1 md:col-span-12 md:row-start-9 md:row-span-12",
  },
  // {
  //   id: 4,
  //   title: "Streets",
  //   category: "Street Photography",
  //   type: "image",
  //   images: [
  //     "/image/projects/streets/img-1.jpg",
  //     "/image/projects/streets/img-2.jpg",
  //     "/image/projects/streets/img-3.jpg",
  //     "/image/projects/streets/img-4.jpg",
  //     "/image/projects/streets/img-5.jpg",
  //     "/image/projects/streets/img-6.jpg",
  //     "/image/projects/streets/img-7.jpg",
  //   ],
  //   layout:
  //     "md:col-start-1 md:col-span-4 md:row-start-17 md:row-span-16 lg:row-span-14 md:self-start md:h-fit",
  // },
];

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function WorkShowcase() {
  const sectionRef = useRef<HTMLElement>(null);

  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const lastWheelTime = useRef(0);

  const [selectedIndex, setSelectedIndex] =
    useState<number | null>(null);

  const [activeImage, setActiveImage] = useState(0);

  const selectedProject =
    selectedIndex !== null ? projects[selectedIndex] : null;

  const isLastImage =
    selectedProject !== null &&
    activeImage === selectedProject.images.length - 1;

  const currentMedia =
    selectedProject?.images[activeImage] ?? "";

  const isVideo =
    selectedProject !== null &&
    (selectedProject.type === "video" ||
      isVideoFile(currentMedia));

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
      const heading = section.querySelector(".work-heading");
      const description = section.querySelector(".work-description");

      if (reducedMotion) {
        gsap.set(
          [heading, description, ...gsap.utils.toArray(".work-card", section)],
          { autoAlpha: 1, y: 0 }
        );
        return;
      }

      // Heading animation
      const intro = gsap.timeline({
        scrollTrigger: {
          trigger: ".work-intro",
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });

      intro
        .fromTo(
          heading,
          { y: 90, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 1.2,
            ease: "power4.out",
          }
        )
        .fromTo(
          description,
          { y: 30, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.65"
        );

      // Individual card animations
      const cards = gsap.utils.toArray<HTMLElement>(
        ".work-card",
        section
      );

      cards.forEach((card, index) => {
        const media = card.querySelector(".project-image");
        const details = card.querySelector(".project-details");

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        });

        timeline.fromTo(
          card,
          { y: 75, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 1,
            delay: index * 0.04,
            ease: "power4.out",
          }
        );

        if (media) {
          timeline.fromTo(
            media,
            { scale: 1.15 },
            {
              scale: 1,
              duration: 1.3,
              ease: "power3.out",
            },
            "-=0.8"
          );
        }

        if (details) {
          timeline.fromTo(
            details,
            { y: 15, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.6,
              ease: "power3.out",
            },
            "-=0.6"
          );
        }
      });
    }, section);

    return () => {
      ctx.revert();
    };
  }, []);

  // ==========================================
  // OPEN / CLOSE ALBUM
  // ==========================================

  const openAlbum = (index: number) => {
    setActiveImage(0);
    setSelectedIndex(index);
  };

  const closeAlbum = () => {
    setSelectedIndex(null);
    setActiveImage(0);

    touchStartX.current = null;
    touchStartY.current = null;
  };

  // ==========================================
  // IMAGE / VIDEO NAVIGATION
  // ==========================================

  const nextImage = () => {
    if (!selectedProject) return;

    setActiveImage((current) =>
      Math.min(current + 1, selectedProject.images.length - 1)
    );
  };

  const previousImage = () => {
    setActiveImage((current) =>
      Math.max(current - 1, 0)
    );
  };

  // ==========================================
  // NEXT CATEGORY
  // ==========================================

  const nextCategory = () => {
    if (selectedIndex === null) return;

    const nextIndex =
      (selectedIndex + 1) % projects.length;

    setSelectedIndex(nextIndex);
    setActiveImage(0);
  };

  // ==========================================
  // MOUSE WHEEL NAVIGATION
  // ==========================================

  const handleWheel = (
    event: WheelEvent<HTMLDivElement>
  ) => {
    event.preventDefault();

    const now = Date.now();

    if (now - lastWheelTime.current < 650) return;
    if (Math.abs(event.deltaY) < 10) return;

    lastWheelTime.current = now;

    if (event.deltaY > 0) {
      if (isLastImage) {
        nextCategory();
      } else {
        nextImage();
      }
    } else {
      previousImage();
    }
  };

  // ==========================================
  // TOUCH INTERACTION
  // ==========================================

  const handleTouchStart = (
    event: TouchEvent<HTMLDivElement>
  ) => {
    touchStartX.current = event.touches[0].clientX;
    touchStartY.current = event.touches[0].clientY;
  };

  const handleTouchEnd = (
    event: TouchEvent<HTMLDivElement>
  ) => {
    if (
      touchStartX.current === null ||
      touchStartY.current === null
    ) {
      return;
    }

    const endX = event.changedTouches[0].clientX;
    const endY = event.changedTouches[0].clientY;

    const differenceX = touchStartX.current - endX;
    const differenceY = touchStartY.current - endY;

    if (
      Math.abs(differenceX) > 45 &&
      Math.abs(differenceX) > Math.abs(differenceY)
    ) {
      if (differenceX > 0) {
        if (isLastImage) {
          nextCategory();
        } else {
          nextImage();
        }
      } else {
        previousImage();
      }
    }

    touchStartX.current = null;
    touchStartY.current = null;
  };

  // ==========================================
  // BODY SCROLL LOCK + KEYBOARD
  // ==========================================

  useEffect(() => {
    if (!selectedProject) return;

    const previousOverflow = document.body.style.overflow;
    const previousOverscroll =
      document.body.style.overscrollBehavior;

    document.body.style.overflow = "hidden";
    document.body.style.overscrollBehavior = "none";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeAlbum();
      }

      if (event.key === "ArrowRight") {
        if (isLastImage) {
          nextCategory();
        } else {
          nextImage();
        }
      }

      if (event.key === "ArrowLeft") {
        previousImage();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.style.overscrollBehavior =
        previousOverscroll;

      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedIndex, activeImage]);

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <>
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

          <div className="work-intro flex min-h-[85svh] flex-col items-center justify-center py-24 text-center sm:min-h-[90svh] lg:min-h-screen">
            <div className="w-full overflow-hidden">
              <h1
                style={{ fontFamily: "'Qualy', cursive" }}
                className="
                  work-heading
                  mx-auto
                  w-full
                  text-center
                  text-[clamp(2rem,5.5vw,5.5rem)]
                  font-medium
                  leading-[0.95]
                  tracking-[-0.065em]
                "
              >
                Photography Work
              </h1>
            </div>

            <p className="work-description mx-auto mt-7 max-w-[420px] text-center text-[10px] font-medium uppercase leading-[1.6] text-white/85 sm:mt-8 sm:text-[11px] md:max-w-[480px] md:text-xs">
              Over the years I completed hundreds of projects
              with several clients. Here is a selection of the
              best ones.
            </p>
          </div>

          {/* PROJECT GRID */}

          <div
            className="
              work-grid
              mx-auto
              grid
              w-[92%]
              max-w-[1550px]
              grid-cols-1
              gap-y-14
              pb-28

              sm:grid-cols-2
              sm:gap-x-6

              md:grid-cols-12
              md:grid-flow-row
              md:auto-rows-[32px]
              md:gap-x-7
              md:gap-y-3

              lg:auto-rows-[40px]
              lg:gap-x-9
              lg:gap-y-4
              lg:pb-40
            "
          >
            {projects.map((project, index) => {
              const firstMedia = project.images[0];

              const firstIsVideo =
                project.type === "video" ||
                isVideoFile(firstMedia);

              const isPortraitCard = project.id === 4;

              return (
                <article
                  key={project.id}
                  className={`
                    work-card
                    group
                    relative
                    flex
                    min-w-0
                    flex-col
                    overflow-hidden

                    ${
                      isPortraitCard
                        ? "md:h-fit md:self-start"
                        : "h-full"
                    }

                    ${project.layout}
                  `}
                >
                  {/* MEDIA BUTTON */}

                  <button
                    type="button"
                    onClick={() => openAlbum(index)}
                    aria-label={`Open ${project.title} album`}
                    data-cursor="view"
                    className={`
                      relative
                      block
                      w-full
                      min-h-0
                      overflow-hidden
                      bg-neutral-900
                      text-left
                      focus-visible:outline
                      focus-visible:outline-2
                      focus-visible:outline-white

                      aspect-[4/3]
                      sm:aspect-[16/10]

                      ${
                        isPortraitCard
                          ? "md:aspect-[9/16] md:h-auto md:flex-none"
                          : "md:aspect-auto md:flex-1"
                      }
                    `}
                  >
                    {firstIsVideo ? (
                      <video
                        src={firstMedia}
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
                          group-hover:scale-[1.04]
                        "
                      />
                    ) : (
                      <img
                        src={firstMedia}
                        alt={project.title}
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
                          group-hover:scale-[1.04]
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
                        project-details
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

                    {/* VIDEO INDICATOR */}

                    {firstIsVideo && (
                      <span
                        className="
                          absolute
                          bottom-4
                          right-4
                          z-10
                          rounded-full
                          bg-black/50
                          px-3
                          py-1
                          text-[9px]
                          uppercase
                          tracking-widest
                          text-white
                          backdrop-blur-sm
                        "
                      >
                        Video
                      </span>
                    )}
                  </button>

                  {/* CARD CAPTION */}

                  <div className="flex shrink-0 items-start justify-between gap-3 pt-3 sm:pt-4">
                    <h2 className="text-base font-medium tracking-tight sm:text-lg lg:text-xl">
                      {project.title}
                    </h2>

                    <span className="pt-1 text-[9px] font-medium uppercase tracking-wider text-neutral-500 sm:text-[10px]">
                      {project.category}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ======================================
          FULL SCREEN CATEGORY ALBUM
      ====================================== */}

      {selectedProject && (
        <div
          className="
            fixed
            inset-0
            z-[9999]
            flex
            flex-col
            overflow-hidden
            bg-[#050505]
            text-white
          "
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedProject.title} album`}
        >
          {/* HEADER */}

          <header className="flex shrink-0 items-center justify-between px-5 py-4 sm:px-10 sm:py-5">
            <div>
              <p className="text-[9px] uppercase tracking-[0.2em] text-white/40">
                Category{" "}
                {String(selectedIndex! + 1).padStart(2, "0")} /{" "}
                {String(projects.length).padStart(2, "0")}
              </p>

              <h2 className="mt-1 text-xl font-medium sm:text-2xl">
                {selectedProject.title}
              </h2>

              <p className="mt-1 text-[10px] uppercase tracking-widest text-neutral-500">
                {selectedProject.category}
              </p>
            </div>

            <button
              type="button"
              onClick={closeAlbum}
              aria-label="Close album"
              className="
                flex
                h-11
                w-11
                items-center
                justify-center
                rounded-full
                border
                border-white/20
                text-2xl
                transition-colors
                hover:bg-white
                hover:text-black
              "
            >
              ×
            </button>
          </header>

          {/* MAIN IMAGE / VIDEO AREA */}

          <div
            onWheel={handleWheel}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="
              relative
              flex
              min-h-0
              flex-1
              touch-pan-y
              items-center
              justify-center
              overflow-hidden
              px-4
              py-5
              sm:px-20
            "
          >
            {/* PREVIOUS BUTTON */}

            <button
              type="button"
              onClick={previousImage}
              disabled={activeImage === 0}
              aria-label="Previous item"
              className="
                absolute
                left-3
                z-10
                hidden
                h-10
                w-10
                items-center
                justify-center
                rounded-full
                border
                border-white/30
                bg-black/50
                text-xl
                transition-all
                hover:bg-white
                hover:text-black
                disabled:cursor-not-allowed
                disabled:opacity-20
                sm:flex
                sm:left-8
              "
            >
              ←
            </button>

            {/* CURRENT MEDIA */}

            {isVideo ? (
              <video
                key={`${selectedProject.id}-${activeImage}`}
                src={currentMedia}
                controls
                autoPlay
                playsInline
                preload="metadata"
                className="
                  h-full
                  w-full
                  max-h-full
                  max-w-full
                  object-contain
                "
              />
            ) : (
              <img
                key={`${selectedProject.id}-${activeImage}`}
                src={currentMedia}
                alt={`${selectedProject.title} photo ${activeImage + 1}`}
                draggable={false}
                data-cursor="view"
                className="
                  max-h-full
                  max-w-full
                  select-none
                  object-contain
                "
              />
            )}

            {/* NEXT BUTTON */}

            <button
              type="button"
              onClick={nextImage}
              disabled={isLastImage}
              aria-label="Next item"
              className="
                absolute
                right-3
                z-10
                hidden
                h-10
                w-10
                items-center
                justify-center
                rounded-full
                border
                border-white/30
                bg-black/50
                text-xl
                transition-all
                hover:bg-white
                hover:text-black
                disabled:cursor-not-allowed
                disabled:opacity-20
                sm:flex
                sm:right-8
              "
            >
              →
            </button>
          </div>

          {/* ALBUM FOOTER */}

          <footer className="flex shrink-0 flex-col items-center gap-4 px-4 py-4 sm:px-8 sm:py-5">

            {/* COUNTER */}

            <p className="text-[10px] tracking-[0.2em] text-neutral-400">
              {String(activeImage + 1).padStart(2, "0")} /{" "}
              {String(selectedProject.images.length).padStart(2, "0")}
            </p>

            {/* MOBILE SWIPE HINT */}

            <p className="text-[9px] uppercase tracking-[0.18em] text-white/30 sm:hidden">
              Swipe to navigate
            </p>

            {/* THUMBNAILS */}

            <div className="flex max-w-full items-center justify-center gap-3 overflow-x-auto">
              {selectedProject.images.map((media, index) => {
                const thumbnailIsVideo =
                  selectedProject.type === "video" ||
                  isVideoFile(media);

                return (
                  <button
                    key={`${selectedProject.id}-${media}-${index}`}
                    type="button"
                    onClick={() => setActiveImage(index)}
                    aria-label={`View item ${index + 1}`}
                    aria-current={
                      activeImage === index ? "true" : undefined
                    }
                    className={`
                      h-12
                      w-14
                      shrink-0
                      overflow-hidden
                      rounded-sm
                      outline-none
                      transition-opacity
                      duration-300
                      sm:h-14
                      sm:w-16
                      ${
                        activeImage === index
                          ? "opacity-100 ring-1 ring-white"
                          : "opacity-40 hover:opacity-100"
                      }
                    `}
                  >
                    {thumbnailIsVideo ? (
                      <video
                        src={media}
                        muted
                        playsInline
                        preload="metadata"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <img
                        src={media}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* NEXT CATEGORY */}

            {isLastImage && (
              <button
                type="button"
                onClick={nextCategory}
                className="
                  group
                  mt-2
                  flex
                  items-center
                  gap-5
                  border-0
                  text-xs
                  uppercase
                  tracking-wider
                  outline-none
                  sm:text-sm
                "
              >
                <span className="text-white/50">
                  Next Category
                </span>

                <span className="font-medium">
                  {
                    projects[
                      (selectedIndex! + 1) % projects.length
                    ].title
                  }
                </span>

                <span className="text-lg transition-transform duration-300 group-hover:translate-x-2">
                  →
                </span>
              </button>
            )}
          </footer>
        </div>
      )}
    </>
  );
}
