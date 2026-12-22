
"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const label = labelRef.current;

    if (!cursor || !label) return;

    // Desktop devices only
    const media = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    );

    if (!media.matches) return;

    // Smooth cursor movement
    const quickX = gsap.quickTo(cursor, "x", {
      duration: 0.4,
      ease: "power3.out",
    });

    const quickY = gsap.quickTo(cursor, "y", {
      duration: 0.4,
      ease: "power3.out",
    });

    // Initial cursor state
    gsap.set(cursor, {
      x: -100,
      y: -100,
      xPercent: -50,
      yPercent: -50,
      width: 14,
      height: 14,
      scale: 1,
      autoAlpha: 0,
    });

    gsap.set(label, {
      autoAlpha: 0,
    });

    document.body.classList.add("custom-cursor-active");

    let isImageHover = false;

    // Show VIEW only on images
    const showImageCursor = () => {
      if (isImageHover) return;

      isImageHover = true;

      gsap.to(cursor, {
        width: 90,
        height: 90,
        scale: 1,
        duration: 0.4,
        ease: "power3.out",
        overwrite: "auto",
      });

      gsap.to(label, {
        autoAlpha: 1,
        duration: 0.25,
        overwrite: "auto",
      });
    };

    // Normal small cursor
    const hideImageCursor = () => {
      if (!isImageHover) return;

      isImageHover = false;

      gsap.to(cursor, {
        width: 14,
        height: 14,
        scale: 1,
        duration: 0.35,
        ease: "power3.out",
        overwrite: "auto",
      });

      gsap.to(label, {
        autoAlpha: 0,
        duration: 0.15,
        overwrite: "auto",
      });
    };

    // Mouse movement
    const handleMouseMove = (event: MouseEvent) => {
      quickX(event.clientX);
      quickY(event.clientY);

      gsap.to(cursor, {
        autoAlpha: 1,
        duration: 0.2,
        overwrite: "auto",
      });

      const target = event.target;

      if (!(target instanceof Element)) {
        hideImageCursor();
        return;
      }

      // Detect actual images, videos or custom image wrappers
      const image = target.closest(
        "img, picture, video, [data-cursor='view']"
      );

      if (image) {
        showImageCursor();
      } else {
        hideImageCursor();
      }
    };

    // Hide cursor when leaving the browser viewport
    const handleMouseLeave = () => {
      hideImageCursor();

      gsap.to(cursor, {
        autoAlpha: 0,
        duration: 0.2,
        overwrite: "auto",
      });
    };

    const handleWindowBlur = () => {
      hideImageCursor();

      gsap.to(cursor, {
        autoAlpha: 0,
        duration: 0.2,
        overwrite: "auto",
      });
    };

    // Event listeners
    document.addEventListener("mousemove", handleMouseMove);
    document.documentElement.addEventListener(
      "mouseleave",
      handleMouseLeave
    );
    window.addEventListener("blur", handleWindowBlur);

    return () => {
      document.body.classList.remove("custom-cursor-active");

      document.removeEventListener("mousemove", handleMouseMove);
      document.documentElement.removeEventListener(
        "mouseleave",
        handleMouseLeave
      );
      window.removeEventListener("blur", handleWindowBlur);

      gsap.killTweensOf(cursor);
      gsap.killTweensOf(label);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="custom-cursor pointer-events-none fixed left-0 top-0 z-[10000] flex items-center justify-center rounded-full bg-white text-black opacity-0 will-change-transform"
    >
      <span
        ref={labelRef}
        className="whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.12em]"
      >
        VIEW
      </span>
    </div>
  );
}
