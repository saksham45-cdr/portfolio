import { Fragment } from "react";

import { MARQUEE_PHRASES } from "@/lib/constants";

function MarqueeRow() {
  return (
    <span className="row">
      {MARQUEE_PHRASES.map((p, i) => (
        <Fragment key={i}>
          <span>{p}</span>
          <span className="star">✦</span>
        </Fragment>
      ))}
    </span>
  );
}

/**
 * Marquee — CSS-only infinite horizontal scroll. Duplicates content so the
 * track can slide -50% without seams. `aria-hidden` because it's decorative.
 */
export default function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        <MarqueeRow />
        <MarqueeRow />
        <MarqueeRow />
        <MarqueeRow />
      </div>
    </div>
  );
}
