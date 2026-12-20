"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState } from "react";

export default function PhotoCarousel({ images, alt }: { images: string[]; alt: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const multiple = images.length > 1;
  const slides: Array<string | null> = images.length ? images : [null];

  const scroll = (direction: 1 | -1) => {
    const element = track.current;
    if (!element) return;
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    element.scrollBy({ left: direction * element.clientWidth, behavior });
  };
  const onScroll = () => {
    const element = track.current;
    if (element && element.clientWidth) setCurrent(Math.round(element.scrollLeft / element.clientWidth));
  };

  return <div className="photo-carousel" {...(multiple ? { role: "group", "aria-roledescription": "carousel", "aria-label": `${alt} photos` } : {})}>
    <div ref={track} className="photo-carousel__track" onScroll={onScroll} {...(multiple ? { tabIndex: 0, role: "region", "aria-label": `${alt} photo slides` } : {})}>
      {slides.map((src, index) => <div key={index} className="photo-carousel__slide" {...(multiple ? { role: "group", "aria-roledescription": "slide", "aria-label": `${index + 1} of ${slides.length}` } : {})}>
        {src
          ? <Image src={src} alt={`${alt} ${index + 1}`} fill unoptimized sizes="(max-width: 1023px) 100vw, 33vw" />
          : <Image src="/munair_logo_plate.jpg" alt="" fill unoptimized sizes="(max-width: 1023px) 100vw, 33vw" className="logo-placeholder" />}
      </div>)}
    </div>
    {multiple && <>
      <button type="button" className="photo-carousel__button photo-carousel__button--prev" onClick={() => scroll(-1)} disabled={current <= 0} aria-label={`Previous ${alt} photo`}><ChevronLeft aria-hidden="true" /></button>
      <button type="button" className="photo-carousel__button photo-carousel__button--next" onClick={() => scroll(1)} disabled={current >= slides.length - 1} aria-label={`Next ${alt} photo`}><ChevronRight aria-hidden="true" /></button>
      <span className="photo-carousel__count" aria-hidden="true">{current + 1} / {slides.length}</span>
    </>}
  </div>;
}
