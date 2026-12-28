import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name}: ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#131418",
          color: "white",
        }}
      >
        <div style={{ display: "flex", fontSize: 44 }}>
          Signi<span style={{ color: "#ee5a24" }}>City</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 92, lineHeight: 1.05 }}>
          <span>Brand experiences.</span>
          <span style={{ color: "#ee5a24" }}>Built to be seen.</span>
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#a3a2a8" }}>
          Events · Exhibition stalls · Retail branding · Corporate gifting
        </div>
      </div>
    ),
    size
  );
}
