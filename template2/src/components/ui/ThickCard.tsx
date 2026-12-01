import type { ReactNode } from "react";

/**
 * Die-cut thick cream cotton cardstock with scalloped perimeter, 3D paper thickness bevel,
 * multi-layered drop shadow, and subtle blind-debossed inner stationery recess.
 */
export function ScallopedCard({
  children,
  className = "",
  innerClassName = "",
}: {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
}) {
  return (
    <div className={`scalloped-card-wrap ${className}`.trim()}>
      <div className={`scalloped-card ${innerClassName}`.trim()}>
        <div className="scalloped-card__grain" aria-hidden="true" />
        <div className="scalloped-card__recess" aria-hidden="true" />
        <div className="scalloped-card__body">{children}</div>
      </div>
    </div>
  );
}

/**
 * Thick matte dark-olive cardstock panel with tactile paper grain, sculpted edge bevel,
 * and an inset scalloped cream/antique-gold foil border matching the Celebration card.
 */
export function OlivePanelCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`olive-card ${className}`.trim()}>
      <div className="olive-card__grain" aria-hidden="true" />
      <div className="olive-card__ornate-frame" aria-hidden="true" />
      <div className="olive-card__body">{children}</div>
    </div>
  );
}
