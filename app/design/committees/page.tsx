import type { Metadata } from "next";
import Link from "next/link";

import { DESIGN_LIST, INSTAGRAM_SIZE } from "@/design/instagram/data";

export const metadata: Metadata = {
  title: "Committee posts | Design studio",
  robots: { index: false, follow: false },
};

function SlideCard({
  slug,
  name,
  slide,
  format,
  label,
}: {
  slug: string;
  name: string;
  slide: number;
  format: "single" | "split" | "triptych";
  label: string;
}) {
  const query = format === "split" ? "?format=split" : format === "triptych" ? "?format=triptych" : "";
  const src = `/api/design/instagram/${slug}/${slide}${query}`;

  return (
    <figure className="min-w-0">
      <a href={src} target="_blank" rel="noreferrer" className="block overflow-hidden border border-[var(--border)] bg-[var(--ice)]">
        <img
          src={src}
          alt={`${name} ${label}`}
          width={INSTAGRAM_SIZE.width}
          height={INSTAGRAM_SIZE.height}
          loading="lazy"
          className="h-auto w-full"
        />
      </a>
      <figcaption className="mt-2 flex items-center justify-between gap-3 text-xs">
        <span className="font-bold uppercase tracking-[.14em] text-[var(--muted)]">{label}</span>
        <Link href={src} target="_blank" rel="noreferrer" className="font-bold text-[var(--blue)] underline underline-offset-4">
          Open PNG
        </Link>
      </figcaption>
    </figure>
  );
}

export default function CommitteeDesignsPage() {
  return (
    <div className="site-container py-16 lg:py-24">
      <div className="max-w-3xl">
        <p className="eyebrow text-[var(--blue)]">Internal design tool</p>
        <h1 className="mt-3 font-display text-5xl leading-[.96] tracking-[-.03em] lg:text-7xl">
          Committee posts.
        </h1>
        <p className="mt-5 max-w-xl text-sm leading-7 text-[var(--muted)]">
          Mid tone only. Every committee has a one-image post and a cover + agenda split. TBMM has a third context slide.
        </p>
      </div>

      <section className="mt-14" aria-labelledby="single-title">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border)] pb-5">
          <div>
            <p className="eyebrow text-[var(--blue)]">Version 01</p>
            <h2 id="single-title" className="mt-1 font-display text-4xl tracking-[-.02em]">Single image</h2>
          </div>
          <p className="text-xs font-bold uppercase tracking-[.14em] text-[var(--muted)]">1 image per committee</p>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {DESIGN_LIST.map((design) => (
            <SlideCard key={design.slug} slug={design.slug} name={design.name} slide={1} format="single" label={`${design.order} · ${design.name}`} />
          ))}
        </div>
      </section>

      <section className="mt-20" aria-labelledby="split-title">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border)] pb-5">
          <div>
            <p className="eyebrow text-[var(--blue)]">Version 02</p>
            <h2 id="split-title" className="mt-1 font-display text-4xl tracking-[-.02em]">Cover + agenda</h2>
          </div>
          <p className="text-xs font-bold uppercase tracking-[.14em] text-[var(--muted)]">2 images per committee · TBMM 3</p>
        </div>

        <div className="mt-8 space-y-12">
          {DESIGN_LIST.map((design) => {
            const isTriptych = Boolean(design.triptych);
            return (
              <div key={design.slug}>
                <h3 className="font-display text-2xl tracking-[-.01em]">
                  {design.order} · {design.name}{isTriptych ? " · Triptych" : ""}
                </h3>
                {isTriptych ? (
                  <div className="mt-4 overflow-hidden border border-[var(--border)]">
                    <div className="grid grid-cols-3 gap-0">
                      {[1, 2, 3].map((slide) => (
                        <img
                          key={slide}
                          src={`/api/design/instagram/${design.slug}/${slide}?format=triptych`}
                          alt={`${design.name} triptych panel ${slide}`}
                          width={INSTAGRAM_SIZE.width}
                          height={INSTAGRAM_SIZE.height}
                          loading="lazy"
                          className="block h-auto w-full"
                        />
                      ))}
                    </div>
                  </div>
                ) : null}
                <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {isTriptych ? (
                    <>
                      <SlideCard slug={design.slug} name={design.name} slide={1} format="triptych" label="Triptych · Left" />
                      <SlideCard slug={design.slug} name={design.name} slide={2} format="triptych" label="Triptych · Center" />
                      <SlideCard slug={design.slug} name={design.name} slide={3} format="triptych" label="Triptych · Right" />
                    </>
                  ) : (
                    <>
                      <SlideCard slug={design.slug} name={design.name} slide={1} format="split" label="Cover" />
                      <SlideCard slug={design.slug} name={design.name} slide={2} format="split" label="Agenda" />
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
