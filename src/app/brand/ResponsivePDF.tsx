
"use client";

import { useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";

import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

// Use the legacy PDF worker
pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/legacy/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

interface ResponsivePDFProps {
  pdf: string;
}

export default function ResponsivePDF({ pdf }: ResponsivePDFProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const [pageWidth, setPageWidth] = useState(800);
  const [numPages, setNumPages] = useState(0);

  useEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    const observer = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect.width;

      if (width) {
        setPageWidth(Math.max(200, Math.min(width, 1200)));
      }
    });

    observer.observe(container);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full overflow-hidden bg-[#151515]"
    >
      <Document
        file={pdf}
        onLoadSuccess={({ numPages }) => setNumPages(numPages)}
        loading={
          <div className="flex min-h-[250px] items-center justify-center text-[10px] uppercase tracking-widest text-white/40">
            Loading Brand Identity...
          </div>
        }
        error={
          <div className="flex min-h-[250px] flex-col items-center justify-center gap-3 text-center">
            <p className="text-xs text-white/60">
              Unable to load PDF.
            </p>
            <a
              href={pdf}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[10px] uppercase tracking-widest underline underline-offset-4"
            >
              Open PDF
            </a>
          </div>
        }
      >
        <div className="flex w-full flex-col items-center gap-3 sm:gap-5">
          {Array.from({ length: numPages }, (_, index) => (
            <div
              key={`page-${index + 1}`}
              className="w-full overflow-hidden bg-white shadow-[0_15px_45px_rgba(0,0,0,0.25)]"
            >
              <Page
                pageNumber={index + 1}
                width={pageWidth}
                renderTextLayer={false}
                renderAnnotationLayer={false}
              />
            </div>
          ))}
        </div>
      </Document>
    </div>
  );
}
