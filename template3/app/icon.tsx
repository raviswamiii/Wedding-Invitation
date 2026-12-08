import { ImageResponse } from "next/og";
import { wedding } from "@/data/wedding";

export const size = {
  width: 64,
  height: 64,
};

export const contentType = "image/png";

export default function Icon() {
  const initials = [
    wedding.couple.partnerTwo.firstName?.[0] ?? "",
    wedding.couple.partnerOne.firstName?.[0] ?? "",
  ]
    .join("")
    .toUpperCase();

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(145deg, #542B3A, #321B29)",
        borderRadius: 16,
        position: "relative",
      }}
    >
      {/* Outer gold frame */}
      <div
        style={{
          width: 54,
          height: 54,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          border: "1.5px solid #C9A96E",
          borderRadius: 13,
          background: "linear-gradient(145deg, #FDF8EE, #EDE0C9)",
          boxShadow: "0 2px 8px rgba(0,0,0,0.25)",
        }}
      >
        {/* Inner ornamental ring */}
        <div
          style={{
            width: 46,
            height: 46,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "1px solid #C9A96E",
            borderRadius: 10,
            position: "relative",
          }}
        >
          {/* Monogram */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#542B3A",
              fontFamily: "Georgia, serif",
              fontSize: 25,
              fontWeight: 500,
              letterSpacing: -2,
              paddingRight: 2,
            }}
          >
            {initials}
          </div>

          {/* Small gold ornament */}
          <div
            style={{
              position: "absolute",
              bottom: 4,
              width: 5,
              height: 5,
              background: "#C9A96E",
              transform: "rotate(45deg)",
            }}
          />
        </div>
      </div>
    </div>,
    {
      ...size,
    },
  );
}
