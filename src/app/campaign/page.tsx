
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
import CustomCursor from "@/components/CustomCursor";

gsap.registerPlugin(ScrollTrigger);

// ==========================================
// TYPES
// ==========================================

interface CampaignImage {
  id: number;
  src: string;
  title: string;
  category: string;
  alt: string;
  layout: string;
}

// ==========================================
// CAMPAIGN IMAGES
// ==========================================

const campaignImages: CampaignImage[] = [
  {
    id: 1,
    src: "/image/projects/poster/img-1.png",
    title: "Campaign 01",
    category: "Creative Campaign",
    alt: "Campaign photography 1",
    layout: "md:col-span-7 md:row-span-7",
  },
  {
    id: 2,
    src: "/image/projects/poster/img-2.png",
    title: "Campaign 02",
    category: "Visual Storytelling",
    alt: "Campaign photography 2",
    layout: "md:col-span-5 md:row-span-5",
  },
  {
    id: 3,
    src: "/image/projects/poster/img-3.png",
    title: "Campaign 03",
    category: "Brand Photography",
    alt: "Campaign photography 3",
    layout: "md:col-span-5 md:row-span-6",
  },
  {
    id: 4,
    src: "/image/projects/poster/img-4.png",
    title: "Campaign 04",
    category: "Creative Direction",
    alt: "Campaign photography 4",
    layout: "md:col-span-7 md:row-span-7",
  },
//   {
//     id: 5,
//     src: "/image/campaign/img-5.jpg",
//     title: "Campaign 05",
//     category: "Editorial",
//     alt: "Campaign photography 5",
//     layout: "md:col-span-4 md:row-span-6",
//   },
//   {
//     id: 6,
//     src: "/image/campaign/img-6.jpg",
//     title: "Campaign 06",
//     category: "Brand Photography",
//     alt: "Campaign photography 6",
//     layout: "md:col-span-4 md:row-span-6",
//   },
//   {
//     id: 7,
//     src: "/image/campaign/img-7.jpg",
//     title: "Campaign 07",
//     category: "Visual Storytelling",
//     alt: "Campaign photography 7",
//     layout: "md:col-span-4 md:row-span-6",
//   },
//   {
//     id: 8,
//     src: "/image/campaign/img-8.jpg",
//     title: "Campaign 08",
//     category: "Creative Campaign",
//     alt: "Campaign photography 8",
//     layout: "md:col-span-6 md:row-span-6",
//   },
//   {
//     id: 9,
//     src: "/image/campaign/img-9.jpg",
//     title: "Campaign 09",
//     category: "Editorial",
//     alt: "Campaign photography 9",
//     layout: "md:col-span-6 md:row-span-6",
//   },
];

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function Campaign() {
  const sectionRef = useRef<HTMLElement>(null);

  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const lastWheelTime = useRef(0);

  const [selectedIndex, setSelectedIndex] =
    useState<number | null>(null);

  const selectedImage =
    selectedIndex !== null
      ? campaignImages[selectedIndex]
      : null;

  const isFirstImage = selectedIndex === 0;
  const isLastImage =
    selectedIndex === campaignImages.length - 1;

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
      const heading = section.querySelector(".campaign-heading");
      const description = section.querySelector(
        ".campaign-description"
      );

      const cards = gsap.utils.toArray<HTMLElement>(
        ".campaign-card",
        section
      );

      if (reducedMotion) {
        gsap.set(
          [heading, description, ...cards],
          { autoAlpha: 1, y: 0 }
        );
        return;
      }

      gsap.fromTo(
        [heading, description],
        {
          y: 50,
          autoAlpha: 0,
        },
        {
          y: 0,
          autoAlpha: 1,
          duration: 1,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section.querySelector(".campaign-intro"),
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );

      cards.forEach((card, index) => {
        const image = card.querySelector(".campaign-image");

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
            y: 65,
            autoAlpha: 0,
          },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.9,
            delay: index * 0.035,
            ease: "power3.out",
          }
        );

        if (image) {
          timeline.fromTo(
            image,
            { scale: 1.12 },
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

    return () => ctx.revert();
  }, []);

  // ==========================================
  // OPEN / CLOSE LIGHTBOX
  // ==========================================

  const openImage = (index: number) => {
    setSelectedIndex(index);
  };

  const closeImage = () => {
    setSelectedIndex(null);

    touchStartX.current = null;
    touchStartY.current = null;
  };

  // ==========================================
  // IMAGE NAVIGATION
  // ==========================================

  const nextImage = () => {
    setSelectedIndex((current) => {
      if (current === null) return null;

      return Math.min(
        current + 1,
        campaignImages.length - 1
      );
    });
  };

  const previousImage = () => {
    setSelectedIndex((current) => {
      if (current === null) return null;

      return Math.max(current - 1, 0);
    });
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
      nextImage();
    } else {
      previousImage();
    }
  };

  // ==========================================
  // TOUCH / SWIPE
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
        nextImage();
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
    if (selectedIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    const previousOverscroll =
      document.body.style.overscrollBehavior;

    document.body.style.overflow = "hidden";
    document.body.style.overscrollBehavior = "none";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeImage();
      }

      if (event.key === "ArrowRight") {
        nextImage();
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
  }, [selectedIndex]);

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
          px-4
          text-white
          sm:px-8
          md:px-10
          lg:px-[5.5%]
        "
      >
           <CustomCursor />
        <div className="mx-auto w-full max-w-[1800px]">

          {/* INTRO */}

          <div
            className="
              campaign-intro
              flex
              min-h-[65svh]
              flex-col
              items-center
              justify-center
              py-24
              text-center
              sm:min-h-[75svh]
              lg:min-h-screen
            "
          >
            <div className="w-full overflow-hidden">
              <h1
                style={{ fontFamily: "'Qualy', cursive" }}
                className="
                  campaign-heading
                  mx-auto
                  w-full
                  text-center
                  text-[clamp(2.2rem,6vw,5.5rem)]
                  font-medium
                  leading-[0.95]
                  tracking-[-0.065em]
                "
              >
                Campaign Poster
              </h1>
            </div>

            <p
              className="
                campaign-description
                mx-auto
                mt-6
                max-w-[450px]
                text-[10px]
                font-medium
                uppercase
                leading-[1.7]
                text-white/60
                sm:mt-8
                sm:text-[11px]
                md:text-xs
              "
            >
              A visual collection of creative campaigns,
              brand stories and photographic explorations.
            </p>
          </div>

          {/* CAMPAIGN GALLERY */}

          <div
            className="
              campaign-grid
              mx-auto
              grid
              w-full
              grid-cols-1
              gap-y-8
              pb-24
              sm:grid-cols-2
              sm:gap-5
              md:grid-cols-12
              md:auto-rows-[32px]
              md:gap-x-6
              md:gap-y-4
              lg:auto-rows-[40px]
              lg:gap-x-9
              lg:gap-y-5
              lg:pb-36
            "
          >
            {campaignImages.map((image, index) => (
              <article
                key={image.id}
                className={`
                  campaign-card
                  group
                  relative
                  min-w-0
                  overflow-hidden
                  ${image.layout}
                `}
              >
                <button
                  type="button"
                  onClick={() => openImage(index)}
                  aria-label={`Enlarge ${image.title}`}
                  className="
                    relative
                    block
                    aspect-[4/5]
                    w-full
                    overflow-hidden
                    bg-neutral-900
                    text-left
                    focus-visible:outline
                    focus-visible:outline-2
                    focus-visible:outline-white
                    sm:aspect-[4/5]
                    md:aspect-auto
                    md:h-full
                  "
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className="
                      campaign-image
                      absolute
                      inset-0
                      h-full
                      w-full
                      object-cover
                      object-center
                      transition-transform
                      duration-700
                      ease-out
                      group-hover:scale-[1.045]
                    "
                  />

                  {/* HOVER OVERLAY */}

                  <div
                    className="
                      pointer-events-none
                      absolute
                      inset-0
                      bg-gradient-to-t
                      from-black/65
                      via-black/0
                      to-transparent
                      opacity-0
                      transition-opacity
                      duration-500
                      group-hover:opacity-100
                    "
                  />

                  {/* IMAGE DETAILS */}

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
                      sm:bottom-5
                      sm:left-5
                    "
                  >
                    <h3 className="text-sm font-medium text-white sm:text-base">
                      {image.title}
                    </h3>

                    <p className="mt-1 text-[9px] uppercase tracking-widest text-white/70">
                      {image.category}
                    </p>
                  </div>

                  {/* VIEW ICON */}

                  <div
                    className="
                      absolute
                      right-4
                      top-4
                      z-10
                      flex
                      h-9
                      w-9
                      items-center
                      justify-center
                      rounded-full
                      border
                      border-white/30
                      bg-black/20
                      text-sm
                      text-white
                      opacity-0
                      backdrop-blur-sm
                      transition-all
                      duration-500
                      group-hover:opacity-100
                    "
                    aria-hidden="true"
                  >
                    ↗
                  </div>
                </button>

                {/* CAPTION */}

                <div className="flex items-start justify-between gap-3 pt-3 sm:pt-4">
                  <h2 className="text-sm font-medium tracking-tight sm:text-base">
                    {image.title}
                  </h2>

                  <span className="pt-1 text-[8px] font-medium uppercase tracking-wider text-neutral-500 sm:text-[9px]">
                    {image.category}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ======================================
          FULLSCREEN IMAGE LIGHTBOX
      ====================================== */}

      {selectedImage && selectedIndex !== null && (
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
          aria-label="Campaign image viewer"
        >
          {/* HEADER */}

          <header
            className="
              flex
              shrink-0
              items-center
              justify-between
              gap-4
              px-4
              py-4
              sm:px-10
              sm:py-5
            "
          >
            <div className="min-w-0">
              <p className="text-[9px] uppercase tracking-[0.2em] text-white/40">
                Campaign /{" "}
                {String(selectedIndex + 1).padStart(2, "0")}{" "}
                of{" "}
                {String(campaignImages.length).padStart(2, "0")}
              </p>

              <h2 className="mt-1 truncate text-lg font-medium sm:text-2xl">
                {selectedImage.title}
              </h2>

              <p className="mt-1 text-[9px] uppercase tracking-widest text-neutral-500 sm:text-[10px]">
                {selectedImage.category}
              </p>
            </div>

            <button
              type="button"
              onClick={closeImage}
              aria-label="Close image viewer"
              className="
                flex
                h-10
                w-10
                shrink-0
                items-center
                justify-center
                rounded-full
                border
                border-white/20
                text-2xl
                transition-colors
                hover:bg-white
                hover:text-black
                sm:h-11
                sm:w-11
              "
            >
              ×
            </button>
          </header>

          {/* MAIN IMAGE AREA */}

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
              px-3
              py-4
              sm:px-20
              sm:py-5
            "
          >
            {/* PREVIOUS */}

            <button
              type="button"
              onClick={previousImage}
              disabled={isFirstImage}
              aria-label="Previous image"
              className="
                absolute
                left-3
                z-10
                hidden
                h-11
                w-11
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

            {/* SELECTED IMAGE */}

            <img
              key={selectedImage.id}
              src={selectedImage.src}
              alt={selectedImage.alt}
              draggable={false}
              className="
                max-h-full
                max-w-full
                select-none
                object-contain
              "
            />

            {/* NEXT */}

            <button
              type="button"
              onClick={nextImage}
              disabled={isLastImage}
              aria-label="Next image"
              className="
                absolute
                right-3
                z-10
                hidden
                h-11
                w-11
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

          {/* FOOTER */}

          <footer
            className="
              flex
              shrink-0
              flex-col
              items-center
              gap-3
              px-3
              py-4
              sm:gap-4
              sm:px-8
              sm:py-5
            "
          >
            {/* COUNTER */}

            <p className="text-[10px] tracking-[0.2em] text-neutral-400">
              {String(selectedIndex + 1).padStart(2, "0")} /{" "}
              {String(campaignImages.length).padStart(2, "0")}
            </p>

            {/* SWIPE HINT */}

            <p className="text-[9px] uppercase tracking-[0.18em] text-white/30 sm:hidden">
              Swipe to navigate
            </p>

            {/* THUMBNAILS */}

            <div
              className="
                flex
                max-w-full
                items-center
                justify-start
                gap-2
                overflow-x-auto
                px-2
                pb-1
                sm:justify-center
                sm:gap-3
              "
            >
              {campaignImages.map((image, index) => (
                <button
                  key={image.id}
                  type="button"
                  onClick={() => setSelectedIndex(index)}
                  aria-label={`View campaign image ${index + 1}`}
                  aria-current={
                    selectedIndex === index ? "true" : undefined
                  }
                  className={`
                    h-11
                    w-12
                    shrink-0
                    overflow-hidden
                    rounded-sm
                    outline-none
                    transition-all
                    duration-300
                    sm:h-14
                    sm:w-16
                    ${
                      selectedIndex === index
                        ? "opacity-100 ring-1 ring-white"
                        : "opacity-40 hover:opacity-100"
                    }
                  `}
                >
                  <img
                    src={image.src}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          </footer>
        </div>
      )}
    </>
  );
}
