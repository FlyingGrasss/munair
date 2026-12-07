import type { ReactNode } from "react";

import { type CommitteeDesign } from "./data";

const SANS = "DM Sans";
const LOGO_RATIO = 880 / 385;

type SlideProps = {
  design: CommitteeDesign;
  assetBaseUrl: string;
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
}: SlideProps & { overlay: number; position: string }) {
  return (
    <>
      <img
        src={`${assetBaseUrl}${design.image}`}
        alt=""
        width={1080}
        height={1350}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 1080,
          height: 1350,
          objectFit: "cover",
          objectPosition: position,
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
          backgroundColor: "#041426",
          opacity: overlay,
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
      }}
    >
      <ImageLayer design={design} assetBaseUrl={assetBaseUrl} overlay={overlay} position={position} />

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
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ display: "flex", width: 8, height: 8, backgroundColor: design.accent }} />
            <span style={{ fontSize: 15, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase" }}>
              {label}
            </span>
          </div>
          <Logo assetBaseUrl={assetBaseUrl} height={34} />
        </div>

        {children}

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: 18,
            borderTop: "1px solid rgba(255,255,255,0.22)",
          }}
        >
          <span style={{ fontSize: 15, fontWeight: 500, letterSpacing: 1.4, color: "rgba(244,248,251,0.64)" }}>
            modelunair.com · @modelunair
          </span>
          <span style={{ fontSize: 15, fontWeight: 500, letterSpacing: 1.4, color: "rgba(244,248,251,0.64)" }}>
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

function CommitteePost({ design, assetBaseUrl }: SlideProps) {
  return (
    <Frame design={design} assetBaseUrl={assetBaseUrl} label={design.kicker} overlay={0.24}>
      <div style={{ display: "flex", flex: 1, flexDirection: "column", paddingTop: 28 }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <Title design={design} />
          <span
            style={{
              marginTop: 18,
              maxWidth: 760,
              fontSize: 21,
              fontWeight: 500,
              lineHeight: 1.4,
              letterSpacing: 2.2,
              color: "rgba(244,248,251,0.72)",
              textTransform: "uppercase",
            }}
          >
            {design.coverSubtitle}
          </span>
        </div>

        <div style={{ display: "flex", flex: 1, minHeight: 28 }} />

        <div style={{ display: "flex", flexDirection: "column" }}>
          <span
            style={{
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: 3.4,
              color: design.accent,
              textTransform: "uppercase",
            }}
          >
            AGENDA
          </span>
          {design.agenda.map((item, index) => (
            <div
              key={item}
              style={{
                display: "flex",
                gap: 18,
                borderTop: "1px solid rgba(255,255,255,0.26)",
                padding: "14px 0",
              }}
            >
              <span
                style={{
                  width: 34,
                  flexShrink: 0,
                  fontSize: 15,
                  fontWeight: 700,
                  letterSpacing: 1,
                  color: design.accent,
                  paddingTop: 5,
                }}
              >
                0{index + 1}
              </span>
              <span style={{ fontSize: 26, fontWeight: 700, lineHeight: 1.18, letterSpacing: -0.3 }}>
                {item}
              </span>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 24, marginTop: 18 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ display: "flex", width: 36, height: 1, backgroundColor: design.accent }} />
            <span
              style={{
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: 3,
                color: "rgba(244,248,251,0.72)",
                textTransform: "uppercase",
              }}
            >
              {design.motto}
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ fontSize: 14, fontWeight: 700, letterSpacing: 2.4, color: design.accent }}>
              {design.abbr}
            </span>
            <span style={{ fontSize: 12, fontWeight: 500, letterSpacing: 2.2, color: "rgba(244,248,251,0.55)" }}>
              COMMITTEE SERIES
            </span>
          </div>
        </div>
      </div>
    </Frame>
  );
}

export function CommitteeSlide({ design, assetBaseUrl }: SlideProps & { slide: number }) {
  return <CommitteePost design={design} assetBaseUrl={assetBaseUrl} />;
}
