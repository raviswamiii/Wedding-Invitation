import { ImageResponse } from "next/og";
import { wedding } from "@/data/wedding";

export const size = {
  width: 64,
  height: 64,
};

export const contentType = "image/png";

export default function Icon() {
  const first =
    wedding.couple.partnerOne.firstName?.charAt(0).toUpperCase() ?? "";
  const second =
    wedding.couple.partnerTwo.firstName?.charAt(0).toUpperCase() ?? "";

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#F5EBDD",
        borderRadius: "50%",
        position: "relative",
      }}
    >
      {/* Outer ornamental border */}
      <div
        style={{
          width: 58,
          height: 58,
          border: "1.5px solid #A77B43",
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* Monogram */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#713B27",
            fontFamily: "Georgia, serif",
            fontSize: 27,
            fontStyle: "italic",
            letterSpacing: -3,
            paddingRight: 3,
          }}
        >
          {first}
          {second}
        </div>
      </div>

      {/* Gold ornamental dots */}
      <div
        style={{
          position: "absolute",
          top: 4,
          width: 4,
          height: 4,
          borderRadius: "50%",
          backgroundColor: "#A77B43",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 4,
          width: 4,
          height: 4,
          borderRadius: "50%",
          backgroundColor: "#A77B43",
        }}
      />
    </div>,
    { ...size },
  );
}
