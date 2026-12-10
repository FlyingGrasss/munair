import { ImageResponse } from "next/og";

import {
  getCommitteeDesign,
  INSTAGRAM_SIZE,
  SLIDES_PER_COMMITTEE,
  STAY_TUNED,
  STAY_TUNED_SLIDES,
  STAY_TUNED_VARIANTS,
} from "@/design/instagram/data";
import { getInstagramFonts } from "@/design/instagram/fonts";
import { CommitteeSlide } from "@/design/instagram/render";
import { StayTunedPost } from "@/design/instagram/stay-tuned";

export const contentType = "image/png";
export const size = INSTAGRAM_SIZE;

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string; slide: string }> },
) {
  const { slug, slide: slideParam } = await params;
  const slide = Number.parseInt(slideParam, 10);
  const fonts = await getInstagramFonts();
  const assetBaseUrl = new URL("/", request.url).origin;
  const searchParams = new URL(request.url).searchParams;
  const requestedVariant = Number.parseInt(searchParams.get("v") ?? "1", 10);
  const variant = Number.isInteger(requestedVariant)
    ? Math.min(STAY_TUNED_VARIANTS, Math.max(1, requestedVariant))
    : 1;
  const requestedTone = searchParams.get("tone");
  const tone =
    requestedTone === "natural"
      ? "natural"
      : requestedTone === "commons-blue"
        ? "commons-blue"
        : requestedTone === "blue"
          ? "blue"
          : "mid";
  const requestedFormat = searchParams.get("format");
  const format = requestedFormat === "split" ? "split" : requestedFormat === "triptych" ? "triptych" : "single";
  const headers = { "Cache-Control": "no-store" };

  if (slug === STAY_TUNED.slug) {
    if (!Number.isInteger(slide) || slide < 1 || slide > STAY_TUNED_SLIDES) {
      return new Response("Design not found", { status: 404 });
    }

    return new ImageResponse(<StayTunedPost slide={slide} variant={variant} assetBaseUrl={assetBaseUrl} />, {
      ...INSTAGRAM_SIZE,
      fonts,
      headers,
    });
  }

  const design = getCommitteeDesign(slug);
  const maxSlide =
    format === "triptych"
      ? design?.triptych
        ? 3
        : 1
      : format === "split"
        ? design?.contextTitle
          ? 3
          : 2
        : SLIDES_PER_COMMITTEE;

  if (!design || !Number.isInteger(slide) || slide < 1 || slide > maxSlide) {
    return new Response("Design not found", { status: 404 });
  }

  return new ImageResponse(<CommitteeSlide design={design} slide={slide} assetBaseUrl={assetBaseUrl} tone={tone} format={format} />, {
    ...INSTAGRAM_SIZE,
    fonts,
    headers,
  });
}
