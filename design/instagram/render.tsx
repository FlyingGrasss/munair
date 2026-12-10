import type { ReactNode } from "react";

import { type CommitteeDesign } from "./data";

const SANS = "DM Sans";
const LOGO_RATIO = 880 / 385;

export type Tone = "blue" | "natural" | "commons-blue" | "mid";

type SlideProps = {
  design: CommitteeDesign;
  assetBaseUrl: string;
  tone?: Tone;
};

function Logo({ assetBaseUrl, height }: { assetBaseUrl: string; height: number }) {
  return (
    <img
      src={`${assetBaseUrl}/munair_logo_mark.png`}
      alt=""
      width={Math.round(height * LOGO_RATIO)}
      height={height}
      style={{ height, width: Math.round(height * LOGO_RATIO) }}
    />
  );
}

function ImageLayer({
  design,
  assetBaseUrl,
  overlay,
  position,
  tone = "blue",
}: SlideProps & { overlay: number; position: string }) {
  const isMid = tone === "mid";
  const image =
    tone === "blue"
      ? design.image
      : tone === "commons-blue"
        ? design.commonsBlueImage ?? design.commonsImage ?? design.image
        : design.commonsImage ?? design.image;
  const isBlueTone = tone === "blue" || tone === "commons-blue";
  const imageStyle = {
    position: "absolute" as const,
    top: 0,
    left: 0,
    width: 1080,
    height: 1350,
    objectFit: "cover" as const,
    objectPosition: position,
  };

  return (
    <>
      <img src={`${assetBaseUrl}${image}`} alt="" width={1080} height={1350} style={imageStyle} />
      {isMid && design.commonsBlueImage ? (
        <img
          src={`${assetBaseUrl}${design.commonsBlueImage}`}
          alt=""
          width={1080}
          height={1350}
          style={{ ...imageStyle, opacity: 0.5 }}
        />
      ) : null}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 1080,
          height: 1350,
          display: "flex",
          backgroundColor: isBlueTone ? "#0e459a" : "#041426",
          opacity: isBlueTone ? 0.2 : 0.1,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 1080,
          height: 1350,
          display: "flex",
          backgroundImage:
            "linear-gradient(180deg, rgba(3,10,20,0.62) 0%, rgba(3,10,20,0.08) 38%, rgba(3,10,20,0.84) 100%)",
        }}
      />
    </>
  );
}

function Frame({
  children,
  design,
  assetBaseUrl,
  label,
  overlay,
  position = "center",
  tone = "blue",
}: SlideProps & { children: ReactNode; label: string; overlay: number; position?: string }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        overflow: "hidden",
        backgroundColor: "#03080f",
        color: "#f4f8fb",
        fontFamily: SANS,
        textShadow: "0 2px 14px rgba(0,0,0,0.45)",
      }}
    >
      <ImageLayer design={design} assetBaseUrl={assetBaseUrl} overlay={overlay} position={position} tone={tone} />

      <div
        style={{
          position: "absolute",
          top: 30,
          right: 30,
          bottom: 30,
          left: 30,
          display: "flex",
          border: "1px solid rgba(255,255,255,0.28)",
        }}
      />

      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          flex: 1,
          padding: "50px 64px 42px",
        }}
      >
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 20 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 7, maxWidth: 760 }}>
            <span style={{ fontSize: 18, fontWeight: 700, letterSpacing: 2.2, color: design.accent, textTransform: "uppercase" }}>
              {label}
            </span>
            <span style={{ fontSize: 23, fontWeight: 700, lineHeight: 1.2, letterSpacing: 0.2, textTransform: "uppercase" }}>
              {design.expansion}
            </span>
            <span style={{ fontSize: 19, lineHeight: 1.35, color: "rgba(244,248,251,0.68)" }}>
              {design.purpose}
            </span>
          </div>
          <Logo assetBaseUrl={assetBaseUrl} height={56} />
        </div>

        {children}

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: 20,
            borderTop: "1px solid rgba(255,255,255,0.22)",
          }}
        >
          <span style={{ fontSize: 26, fontWeight: 500, letterSpacing: 0.6, color: "rgba(244,248,251,0.82)" }}>
            modelunair.com · @modelunair
          </span>
          <span style={{ fontSize: 26, fontWeight: 500, letterSpacing: 0.6, color: "rgba(244,248,251,0.82)" }}>
            5–6–7 MARCH 2027 · İZMİR
          </span>
        </div>
      </div>
    </div>
  );
}

function Title({ design }: { design: CommitteeDesign }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        maxWidth: 940,
        fontSize: design.coverTitleSize,
        fontWeight: 700,
        lineHeight: 0.86,
        letterSpacing: -5,
        textTransform: "uppercase",
      }}
    >
      <span>{design.titleLines[0]}</span>
      {design.titleConnector ? (
        <span
          style={{
            margin: "10px 0",
            fontSize: design.coverTitleSize * 0.38,
            fontWeight: 700,
            lineHeight: 1,
            letterSpacing: 12,
            color: design.accent,
          }}
        >
          {design.titleConnector}
        </span>
      ) : null}
      {design.titleLines.slice(1).map((line) => (
        <span key={line}>{line}</span>
      ))}
    </div>
  );
}

function CommitteePost({ design, assetBaseUrl, tone = "blue" }: SlideProps) {
  return (
    <Frame design={design} assetBaseUrl={assetBaseUrl} label={design.kicker} overlay={0.24} position={design.imagePosition ?? "center"} tone={tone}>
      <div style={{ display: "flex", flex: 1, flexDirection: "column", paddingTop: 28 }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <Title design={design} />
          <span
            style={{
              marginTop: 22,
              maxWidth: 820,
              fontSize: 34,
              fontWeight: 500,
              lineHeight: 1.35,
              letterSpacing: 1.8,
              color: "rgba(244,248,251,0.82)",
              textTransform: "uppercase",
            }}
          >
            {design.coverSubtitle}
          </span>
        </div>

        <div style={{ display: "flex", flex: 1, minHeight: 28 }} />

        <div style={{ display: "flex", flexDirection: "column", maxWidth: 920 }}>
          <span
            style={{
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: 2.4,
              color: design.accent,
              textTransform: "uppercase",
            }}
          >
            AGENDA
          </span>
          <div
            style={{
              display: "flex",
              borderTop: "1px solid rgba(255,255,255,0.26)",
              padding: "12px 0",
            }}
          >
            <span style={{ fontSize: 28, fontWeight: 700, lineHeight: 1.18, letterSpacing: -0.3 }}>
              {design.agenda[0]}
            </span>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 24, marginTop: 22 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ display: "flex", width: 48, height: 1, flexShrink: 0, backgroundColor: design.accent }} />
            <span
              style={{
                fontSize: 24,
                fontWeight: 700,
                letterSpacing: 2.2,
                color: "rgba(244,248,251,0.82)",
                textTransform: "uppercase",
              }}
            >
              {design.motto}
            </span>
          </div>
          <span style={{ fontSize: 26, fontWeight: 700, letterSpacing: 2.2, color: design.accent }}>
            {design.abbr}
          </span>
        </div>
      </div>
    </Frame>
  );
}

function Cover({ design, assetBaseUrl, tone = "blue" }: SlideProps) {
  return (
    <Frame design={design} assetBaseUrl={assetBaseUrl} label={design.kicker} overlay={0.24} position={design.imagePosition ?? "center"} tone={tone}>
      <div style={{ display: "flex", flex: 1, flexDirection: "column", justifyContent: "space-between", paddingTop: 28 }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <Title design={design} />
          <span
            style={{
              marginTop: 22,
              maxWidth: 820,
              fontSize: 34,
              fontWeight: 500,
              lineHeight: 1.35,
              letterSpacing: 1.8,
              color: "rgba(244,248,251,0.82)",
              textTransform: "uppercase",
            }}
          >
            {design.coverSubtitle}
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 24 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ display: "flex", width: 48, height: 1, flexShrink: 0, backgroundColor: design.accent }} />
            <span
              style={{
                fontSize: 24,
                fontWeight: 700,
                letterSpacing: 2.2,
                color: "rgba(244,248,251,0.82)",
                textTransform: "uppercase",
              }}
            >
              {design.motto}
            </span>
          </div>
          <span style={{ fontSize: 26, fontWeight: 700, letterSpacing: 2.2, color: design.accent }}>
            {design.abbr}
          </span>
        </div>
      </div>
    </Frame>
  );
}

function Agenda({ design, assetBaseUrl, tone = "blue" }: SlideProps) {
  return (
    <Frame design={design} assetBaseUrl={assetBaseUrl} label="AGENDA" overlay={0.24} position={design.imagePosition ?? "center"} tone={tone}>
      <div style={{ display: "flex", flex: 1, flexDirection: "column", justifyContent: "center", paddingTop: 24 }}>
        <span
          style={{
            fontSize: 26,
            fontWeight: 700,
            letterSpacing: 2.6,
            color: design.accent,
            textTransform: "uppercase",
          }}
        >
          {design.slideTwoKicker}
        </span>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginTop: 20,
            fontSize: 94,
            fontWeight: 700,
            lineHeight: 0.9,
            letterSpacing: -4,
            textTransform: "uppercase",
          }}
        >
          {design.slideTwoTitle.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </div>

        <div style={{ display: "flex", flexDirection: "column", marginTop: 48, borderTop: "1px solid rgba(255,255,255,0.26)" }}>
          <div style={{ display: "flex", padding: "26px 0" }}>
            <div style={{ display: "flex", flex: 1, flexDirection: "column" }}>
              <span style={{ fontSize: 40, fontWeight: 700, lineHeight: 1.18 }}>{design.agenda[0]}</span>
              <span style={{ marginTop: 12, maxWidth: 820, fontSize: 26, lineHeight: 1.45, color: "rgba(244,248,251,0.7)" }}>
                {design.agendaDetails[0]}
              </span>
            </div>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 34 }}>
          <div style={{ display: "flex", width: 48, height: 1, backgroundColor: design.accent }} />
          <span style={{ fontSize: 24, fontWeight: 700, letterSpacing: 2.2, color: "rgba(244,248,251,0.82)", textTransform: "uppercase" }}>
            {design.motto}
          </span>
        </div>
      </div>
    </Frame>
  );
}

function Context({ design, assetBaseUrl, tone = "blue" }: SlideProps) {
  return (
    <Frame design={design} assetBaseUrl={assetBaseUrl} label="CONTEXT" overlay={0.24} position={design.imagePosition ?? "center"} tone={tone}>
      <div style={{ display: "flex", flex: 1, flexDirection: "column", justifyContent: "center", paddingTop: 24 }}>
        <span style={{ fontSize: 26, fontWeight: 700, letterSpacing: 2.6, color: design.accent, textTransform: "uppercase" }}>
          {design.contextTitle}
        </span>
        <div style={{ display: "flex", flexDirection: "column", marginTop: 20, fontSize: 108, fontWeight: 700, lineHeight: 0.9, letterSpacing: -4 }}>
          <span>{design.contextDate}</span>
        </div>
        <p style={{ maxWidth: 820, margin: "40px 0 0", fontSize: 34, lineHeight: 1.5, color: "rgba(244,248,251,0.78)" }}>
          {design.contextText}
        </p>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 42 }}>
          <div style={{ display: "flex", width: 48, height: 1, backgroundColor: design.accent }} />
          <span style={{ fontSize: 24, fontWeight: 700, letterSpacing: 2.2, color: "rgba(244,248,251,0.82)", textTransform: "uppercase" }}>
            {design.motto}
          </span>
        </div>
      </div>
    </Frame>
  );
}

function TriptychPanel({ design, assetBaseUrl, slide }: SlideProps & { slide: number }) {
  const width = 1080;
  const height = 1350;
  const totalWidth = width * 3;
  const offset = -(slide - 1) * width;
  return (
    <div
      style={{
        width,
        height,
        display: "flex",
        position: "relative",
        overflow: "hidden",
        backgroundColor: "#03080f",
        color: "#f4f8fb",
        fontFamily: SANS,
        textShadow: "0 2px 14px rgba(0,0,0,0.45)",
      }}
    >
      <div style={{ position: "absolute", top: 0, left: offset, width: totalWidth, height, display: "flex" }}>
        <img
          src={`${assetBaseUrl}${design.commonsImage ?? design.image}`}
          alt=""
          width={totalWidth}
          height={height}
          style={{ position: "absolute", top: 0, left: 0, width: totalWidth, height, objectFit: "cover", objectPosition: design.imagePosition ?? "center" }}
        />
        {design.commonsBlueImage ? (
          <img
            src={`${assetBaseUrl}${design.commonsBlueImage}`}
            alt=""
            width={totalWidth}
            height={height}
            style={{ position: "absolute", top: 0, left: 0, width: totalWidth, height, objectFit: "cover", objectPosition: design.imagePosition ?? "center", opacity: 0.5 }}
          />
        ) : null}
        <div style={{ position: "absolute", top: 0, left: 0, width: totalWidth, height, display: "flex", backgroundColor: "#041426", opacity: 0.12 }} />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: totalWidth,
            height,
            display: "flex",
            backgroundImage: "linear-gradient(180deg, rgba(3,10,20,0.66) 0%, rgba(3,10,20,0.05) 38%, rgba(3,10,20,0.82) 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: totalWidth,
            height,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "56px 0 48px",
          }}
        >
          <span style={{ fontSize: 26, fontWeight: 700, letterSpacing: 8, color: "rgba(244,248,251,0.62)", textTransform: "uppercase" }}>
            MUNAIR'27 · COMMITTEE SERIES
          </span>

          <span
            style={{
              display: "flex",
              fontFamily: "DM Serif Display",
              fontSize: 760,
              fontWeight: 400,
              lineHeight: 0.82,
              letterSpacing: 10,
              color: "#e8f2fb",
              textTransform: "uppercase",
            }}
          >
            TBMM
          </span>

          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
            <div style={{ display: "flex", width: 920, height: 1, backgroundColor: "rgba(244,248,251,0.35)" }} />
            <span style={{ fontSize: 74, fontWeight: 700, letterSpacing: 10 }}>
              {design.contextDate}
            </span>
            <span style={{ fontSize: 30, fontWeight: 700, letterSpacing: 8, color: "rgba(244,248,251,0.7)", textTransform: "uppercase" }}>
              {design.contextTitle}
            </span>
            <img src={`${assetBaseUrl}/munair_logo_mark.png`} alt="" width={240} height={105} style={{ marginTop: 6, height: 105, width: 240 }} />
          </div>
        </div>
      </div>
    </div>
  );
}

export function CommitteeSlide({
  design,
  assetBaseUrl,
  tone = "mid",
  format = "single",
  slide,
}: SlideProps & { slide: number; format?: "single" | "split" | "triptych" }) {
  if (format === "triptych") {
    return <TriptychPanel design={design} assetBaseUrl={assetBaseUrl} slide={slide} tone={tone} />;
  }

  if (format === "split") {
    if (slide === 1) return <Cover design={design} assetBaseUrl={assetBaseUrl} tone={tone} />;
    if (slide === 2 && design.contextTitle) return <Context design={design} assetBaseUrl={assetBaseUrl} tone={tone} />;
    return <Agenda design={design} assetBaseUrl={assetBaseUrl} tone={tone} />;
  }

  return <CommitteePost design={design} assetBaseUrl={assetBaseUrl} tone={tone} />;
}
