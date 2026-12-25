"use client";

import {
  useEffect,
  useRef,
  useState,
  type WheelEvent,
  type TouchEvent,
} from "react";

import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CustomCursor from "@/components/CustomCursor";

gsap.registerPlugin(ScrollTrigger);

// ==========================================
// DYNAMIC PDF IMPORT
// ==========================================

const ResponsivePDF = dynamic(() => import("../brand/ResponsivePDF"), {
  ssr: false,
  loading: () => (
    <div className="flex min-h-[300px] items-center justify-center bg-[#151515] text-[10px] uppercase tracking-[0.2em] text-white/40 sm:min-h-[450px] lg:min-h-[600px]">
      Loading PDF Viewer...
    </div>
  ),
});

// ==========================================
// TYPES
// ==========================================

interface CampaignImage {
  id: number;
  src: string;
  title: string;
  category: string;
  alt: string;
}

// ==========================================
// CAMPAIGN DATA - EXACTLY 4 CARDS
// ==========================================

const campaignImages: CampaignImage[] = [
  {
    id: 1,
    src: "/image/projects/poster/img-1.png",
    title: "Campaign 01",
    category: "Creative Campaign",
    alt: "Creative campaign poster one",
  },
  {
    id: 2,
    src: "/image/projects/poster/img-2.png",
    title: "Campaign 02",
    category: "Visual Storytelling",
    alt: "Visual storytelling campaign poster",
  },
  {
    id: 3,
    src: "/image/projects/poster/img-3.png",
    title: "Campaign 03",
    category: "Brand Photography",
    alt: "Brand photography campaign poster",
  },
  {
    id: 4,
    src: "/image/projects/poster/img-4.png",
    title: "Campaign 04",
    category: "Creative Direction",
    alt: "Creative direction campaign poster",
  },
];

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function CampaignStrategy() {
  const sectionRef = useRef<HTMLElement>(null);

  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const lastWheelTime = useRef(0);

  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const selectedImage =
    selectedIndex !== null ? campaignImages[selectedIndex] : null;

  const isFirstImage = selectedIndex === 0;

  const isLastImage = selectedIndex === campaignImages.length - 1;

  // ==========================================
  // IMAGE NAVIGATION
  // ==========================================

  const nextImage = () => {
    setSelectedIndex((current) => {
      if (current === null) return null;

      return Math.min(current + 1, campaignImages.length - 1);
    });
  };

  const previousImage = () => {
    setSelectedIndex((current) => {
      if (current === null) return null;

      return Math.max(current - 1, 0);
    });
  };

  const openImage = (index: number) => {
    setSelectedIndex(index);
  };

  const closeImage = () => {
    setSelectedIndex(null);
    touchStartX.current = null;
    touchStartY.current = null;
  };

  // ==========================================
  // GSAP SCROLL ANIMATIONS
  // ==========================================

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const ctx = gsap.context(() => {
      const heading = section.querySelector(".campaign-heading");

      const description = section.querySelector(".campaign-description");

      const cards = gsap.utils.toArray<HTMLElement>(".campaign-card", section);

      const pdfSection = section.querySelector(".campaign-pdf-section");

      if (reducedMotion) {
        gsap.set([heading, description, ...cards, pdfSection], {
          autoAlpha: 1,
          y: 0,
        });

        return;
      }

      // INTRO

      gsap
        .timeline({
          scrollTrigger: {
            trigger: section.querySelector(".campaign-intro"),
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        })
        .fromTo(
          heading,
          {
            y: 65,
            autoAlpha: 0,
          },
          {
            y: 0,
            autoAlpha: 1,
            duration: 1.1,
            ease: "power4.out",
          },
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
          "-=0.6",
        );

      // CAMPAIGN CARDS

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
            y: 55,
            autoAlpha: 0,
          },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.9,
            delay: index * 0.06,
            ease: "power3.out",
          },
        );

        if (image) {
          timeline.fromTo(
            image,
            {
              scale: 1.12,
            },
            {
              scale: 1,
              duration: 1.2,
              ease: "power3.out",
            },
            "-=0.7",
          );
        }
      });

      // PDF REVEAL

      if (pdfSection) {
        gsap.fromTo(
          pdfSection,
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
              trigger: pdfSection,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          },
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  // ==========================================
  // LIGHTBOX MOUSE WHEEL
  // ==========================================

  const handleWheel = (event: WheelEvent<HTMLDivElement>) => {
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
  // TOUCH / SWIPE NAVIGATION
  // ==========================================

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0].clientX;
    touchStartY.current = event.touches[0].clientY;
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || touchStartY.current === null) {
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
    const previousOverscroll = document.body.style.overscrollBehavior;

    document.body.style.overflow = "hidden";
    document.body.style.overscrollBehavior = "none";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedIndex(null);
      }

      if (event.key === "ArrowRight") {
        setSelectedIndex((current) => {
          if (current === null) return null;

          return Math.min(current + 1, campaignImages.length - 1);
        });
      }

      if (event.key === "ArrowLeft") {
        setSelectedIndex((current) => {
          if (current === null) return null;

          return Math.max(current - 1, 0);
        });
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.style.overscrollBehavior = previousOverscroll;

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
          lg:px-[8%]
          xl:px-[10%]
          2xl:px-[12%]
        "
      >
        <CustomCursor />

        <div className="mx-auto w-full max-w-[1800px]">
          {/* ==================================
              INTRO
          ================================== */}

          <div
            className="
              campaign-intro
              flex
              min-h-[75svh]
              flex-col
              items-center
              justify-center
              py-24
              text-center
              sm:min-h-[85svh]
              lg:min-h-screen
            "
          >
            <div className="w-full overflow-hidden">
              <h1
                style={{
                  fontFamily: "'Qualy', cursive",
                }}
                className="
                  campaign-heading
                  mx-auto
                  text-[clamp(2.3rem,7vw,6rem)]
                  font-medium
                  uppercase
                  leading-[0.95]
                  tracking-[-0.065em]
                "
              >
                Campaign &amp; Strategy
              </h1>
            </div>

            <p
              className="
                campaign-description
                mx-auto
                mt-7
                max-w-[460px]
                text-[10px]
                font-medium
                uppercase
                leading-[1.8]
                text-white/60
                sm:text-[11px]
                md:text-xs
              "
            >
              A collection of creative campaigns, strategic visual concepts,
              brand stories and photographic explorations.
            </p>
          </div>

          {/* ==================================
              CAMPAIGN GALLERY
              ZIGZAG LAYOUT
          ================================== */}

          <div
            className="
              campaign-grid
              mx-auto
              grid
              w-full
              max-w-[1450px]
              grid-cols-1
              items-start
              gap-y-12
              pb-28
              sm:grid-cols-2
              sm:gap-x-7
              sm:gap-y-16
              md:gap-x-10
              lg:gap-x-16
              lg:gap-y-20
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
                  ${index % 2 === 1 ? "sm:mt-20 lg:mt-28" : ""}
                `}
              >
                {/* IMAGE BUTTON */}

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

                {/* CARD CAPTION */}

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

          {/* ==================================
              CAMPAIGN PDF PRESENTATION
              SAME WIDTH AS GALLERY
          ================================== */}

          <div
            className="
              campaign-pdf-section
              mx-auto
              w-full
              max-w-[1450px]
              pb-28
              lg:pb-36
            "
          >
            {/* PDF INFORMATION */}

            <div className="mb-8 flex items-end justify-between gap-4 sm:mb-10">
              <div>
                <p className="mb-2 text-[9px] uppercase tracking-[0.2em] text-white/35">
                  Campaign / 01
                </p>

                <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl">
                  Campaign Strategy
                </h2>
                <p className="mt-1 text-[9px] uppercase tracking-[0.18em] text-white/40">
                  Creative Direction / Visual Strategy
                </p>
              </div>

              <span className="shrink-0 text-[10px] tracking-widest text-white/40">
                2026
              </span>
            </div>

            {/* PDF FRAME */}

            <div
              className="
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
              <ResponsivePDF pdf="/Campaign.pdf" />
            </div>

            {/* PDF FOOTER */}

            <div className="mt-5 flex w-full items-center justify-between gap-3 pt-4">
              <span className="text-[8px] uppercase tracking-[0.2em] text-white/35 sm:text-[9px]">
                Campaign Strategy / Portfolio
              </span>

              <span className="text-right text-[8px] uppercase tracking-[0.2em] text-white/35 sm:text-[9px]">
                Creative Collection
              </span>
            </div>
          </div>

          {/* ==================================
              SECTION FOOTER
          ================================== */}

          <div className="flex flex-col justify-between gap-2 py-5 text-[8px] uppercase tracking-[0.2em] text-white/30 sm:flex-row sm:items-center sm:text-[9px]">
            <span>Creative Direction / Campaigns</span>
            <span>Campaign Collection / 01</span>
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
                Campaign / {String(selectedIndex + 1).padStart(2, "0")} of{" "}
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
                sm:left-8
                sm:flex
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
                sm:right-8
                sm:flex
              "
            >
              →
            </button>
          </div>

          {/* LIGHTBOX FOOTER */}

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
            <p className="text-[10px] tracking-[0.2em] text-neutral-400">
              {String(selectedIndex + 1).padStart(2, "0")} /{" "}
              {String(campaignImages.length).padStart(2, "0")}
            </p>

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
                  aria-current={selectedIndex === index ? "true" : undefined}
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
