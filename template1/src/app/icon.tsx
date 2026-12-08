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
        background: "#F7F1E8",
        borderRadius: "50%",
      }}
    >
      <div
        style={{
          width: 56,
          height: 56,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          border: "1.5px solid #B18A55",
          borderRadius: "50%",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#713E32",
            fontFamily: "Georgia, serif",
            fontSize: 29,
            fontStyle: "italic",
            letterSpacing: -3,
            paddingRight: 3,
          }}
        >
          {first}
          {second}
        </div>

        {/* Decorative gold details */}
        <div
          style={{
            position: "absolute",
            top: 3,
            width: 4,
            height: 4,
            borderRadius: "50%",
            background: "#B18A55",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: 3,
            width: 4,
            height: 4,
            borderRadius: "50%",
            background: "#B18A55",
          }}
        />
      </div>
    </div>,
    { ...size },
  );
}
