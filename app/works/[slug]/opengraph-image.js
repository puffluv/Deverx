import { ImageResponse } from "next/og";
import { getWorkBySlug } from "../../../lib/works";

export const size = {
  width: 1200,
  height: 630
};

export const contentType = "image/png";

export default async function OpenGraphImage({ params }) {
  const item = await getWorkBySlug(params.slug);

  if (!item) {
    return new ImageResponse(
      (
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#050505",
            color: "#ffffff",
            fontSize: 64,
            fontWeight: 800
          }}
        >
          DEVERX
        </div>
      ),
      size
    );
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px",
          background:
            "radial-gradient(circle at 15% 15%, rgba(200, 44, 102, 0.35), transparent 55%), linear-gradient(140deg, #030303, #0a0a0b 55%, #060607)",
          color: "#ffffff",
          fontFamily: "Arial, sans-serif"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div
            style={{
              border: "1px solid rgba(255,255,255,0.24)",
              borderRadius: 999,
              padding: "10px 18px",
              fontSize: 24
            }}
          >
            DEVERX SOUND
          </div>
          <div style={{ fontSize: 24, color: "#c82c66", fontWeight: 700 }}>{item.year}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 24, opacity: 0.86 }}>{item.contentTypeEn || item.contentType}</div>
          <div style={{ fontSize: 76, lineHeight: 1.02, fontWeight: 900, maxWidth: "96%" }}>{item.title}</div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ fontSize: 28, color: "#d5d5db" }}>{item.client}</div>
          <div
            style={{
              border: "1px solid rgba(200,44,102,0.75)",
              borderRadius: 999,
              padding: "8px 16px",
              fontSize: 20,
              color: "#ffffff",
              background: "rgba(200,44,102,0.18)"
            }}
          >
            Case Study
          </div>
        </div>
      </div>
    ),
    size
  );
}
