"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import Link from "next/link";

export default function Popup({ popupData }: { popupData?: any[] }) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
    const swiperRef = useRef<SwiperType | null>(null);

  // Flatten all popup items into a single array of slides
  const allSlides = useMemo(() => {
    if (!popupData || !Array.isArray(popupData)) return [];
    
    return popupData.flatMap((popup) => {
      if (!popup.items || !Array.isArray(popup.items)) return [];
      
      return popup.items.map((item: any) => ({
        ...item,
        popupType: popup.type, // "image" or "video"
        orientation: item.orientation || popup.orientation || "squar",
      }));
    });
  }, [popupData]);

  useEffect(() => {
    if (allSlides.length === 0) return;

    // Delay opening so the popup doesn't compete with the hero carousel
    const timer = setTimeout(() => setIsOpen(true), 2000);
    return () => clearTimeout(timer);
  }, [allSlides]);

  const closePopup = () => {
    setIsOpen(false);
  };

  if (allSlides.length === 0) return null;

  const hasMultipleSlides = allSlides.length > 1;

  const navBtn = "flex size-8 cursor-pointer items-center justify-center rounded-full bg-blue text-white transition-colors hover:bg-blue-deep disabled:cursor-default disabled:opacity-30";

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="popup-container"
          className="fixed bottom-4 left-4 z-[999] w-[calc(100vw-2rem)] max-w-[340px] overflow-hidden rounded-xl border border-line bg-white shadow-2xl"
          initial={{ x: -40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -40, opacity: 0 }}
          transition={{ duration: 0.6 }}
          role="dialog"
          aria-label="Promotional offer"
        >
            <button
              className="absolute right-2 top-2 z-50 flex size-8 cursor-pointer items-center justify-center rounded-full bg-black/50 hover:bg-black/80 transition-colors p-1 text-lg text-white backdrop-blur-md"
              onClick={closePopup}
              aria-label="Close popup"
            >
              &times;
            </button>

            <Swiper
              onSwiper={(swiper) => { swiperRef.current = swiper; }}
              onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
                            autoHeight
              className="w-full"
            >
              {allSlides.map((content: any, index: number) => {
                const isImage = content.popupType === "image";
                const linkHref = content.link ? `/${content.link}` : "#";
                const imgSrc =
                  isImage && content.imglink && content.imglink.length > 0
                    ? content.imglink[0].url
                    : "";

                // Text has priority; image is the fallback when content has no visible text
                const hasText = !!content.content?.replace(/<[^>]*>|&nbsp;/g, "").trim();

                return (
                  <SwiperSlide key={index} className="h-full w-full bg-white">
                    {hasText ? (
                      <div className="flex max-h-[60vh] flex-col overflow-y-auto bg-tech">
                        <div className="h-2 shrink-0 bg-[linear-gradient(90deg,var(--color-blue-deep),var(--color-blue))]" />
                        <div className="flex flex-col p-5">
                          <span className="mono mb-3 inline-flex w-fit items-center gap-2 rounded-full bg-blue/10 px-3 py-1 text-xs font-semibold uppercase text-blue">
                            <span className="size-2 rounded-full bg-blue" />
                            What&apos;s New
                          </span>
                          {content.title && <h2 className="text-xl text-ink">{content.title}</h2>}
                          <div className="my-3 h-[3px] w-14 rounded bg-blue" />
                          <div className="max-w-none text-sm text-muted [&_a]:text-blue [&_a]:underline [&_p+p]:mt-3 [&_ul]:list-disc [&_ul]:pl-5" dangerouslySetInnerHTML={{ __html: content.content }} />
                        </div>
                      </div>
                    ) : isImage ? (
                      imgSrc && (
                        <Link href={linkHref} className="block">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={imgSrc} alt={content.title || "Promotional offer"} className="block h-auto max-h-[320px] w-full object-cover" />
                        </Link>
                      )
                    ) : (
                      <div className="aspect-video w-full bg-black">
                        <iframe
                          src={content.src.includes("?") ? `${content.src}&autoplay=1&mute=1` : `${content.src}?autoplay=1&mute=1`}
                          title={content.title || "Video Popup"}
                          className="size-full object-cover shadow"
                          frameBorder="0"
                          allow="autoplay; fullscreen"
                          allowFullScreen
                        />
                      </div>
                    )}
                  </SwiperSlide>
                );
              })}
            </Swiper>

            {hasMultipleSlides && (
              <div className="flex items-center justify-between border-t border-line bg-white px-3 py-2">
                <button className={navBtn} disabled={activeIndex === 0} onClick={() => swiperRef.current?.slidePrev()} aria-label="Previous">&#8592;</button>
                <span className="mono text-xs text-muted">{activeIndex + 1} / {allSlides.length}</span>
                <button className={navBtn} disabled={activeIndex === allSlides.length - 1} onClick={() => swiperRef.current?.slideNext()} aria-label="Next">&#8594;</button>
              </div>
            )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
