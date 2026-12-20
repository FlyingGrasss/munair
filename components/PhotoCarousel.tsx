"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";

export default function PhotoCarousel({ images, alt }: { images: string[]; alt: string }) {
  const track = useRef<HTMLDivElement>(null);
  const slides = images.length ? images : [null];
  const scroll = (direction: 1 | -1) => {
    const element = track.current;
    if (element) element.scrollBy({ left: direction * element.clientWidth, behavior: "smooth" });
  };

  return <div className="photo-carousel">
    <div ref={track} className="photo-carousel__track" tabIndex={0} aria-label={`${alt} photos`}>
      {slides.map((src, index) => <div key={src ?? "placeholder"} className="photo-carousel__slide">
        {src
          ? <Image src={src} alt={`${alt} ${index + 1}`} fill unoptimized sizes="(max-width: 1023px) 100vw, 33vw" />
          : <Image src="/munair_logo_plate.jpg" alt="" fill unoptimized sizes="(max-width: 1023px) 100vw, 33vw" className="logo-placeholder" />}
      </div>)}
    </div>
    {images.length > 1 && <>
      <button type="button" className="photo-carousel__button photo-carousel__button--prev" onClick={() => scroll(-1)} aria-label={`Previous ${alt} photo`}><ChevronLeft aria-hidden="true" /></button>
      <button type="button" className="photo-carousel__button photo-carousel__button--next" onClick={() => scroll(1)} aria-label={`Next ${alt} photo`}><ChevronRight aria-hidden="true" /></button>
    </>}
  </div>;
}
