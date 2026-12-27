"use client";

import { useEffect, useState } from "react";

const screenFiles = [
  "/figma-screens/grid-ai-sales-pace.png.b64",
  "/figma-screens/grid-ai-supplier-issue.png.b64",
  "/figma-screens/grid-ai-talk-to-tso.png.b64",
];

export default function CaseStudyCover() {
  const [screens, setScreens] = useState([]);

  useEffect(() => {
    let cancelled = false;

    Promise.all(
      screenFiles.map(async (src) => {
        const response = await fetch(src, { cache: "force-cache" });
        if (!response.ok) throw new Error("Could not load GRID AI design capture");
        const base64 = (await response.text()).trim();
        return `data:image/png;base64,${base64}`;
      })
    )
      .then((images) => {
        if (!cancelled) setScreens(images);
      })
      .catch(() => {
        if (!cancelled) setScreens([]);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  if (!screens.length) {
    return (
      <div className="case-grid-cover case-grid-cover--loading" aria-hidden="true">
        <span>GRID AI / PRODUCT DESIGN</span>
      </div>
    );
  }

  return (
    <div className="case-grid-cover" aria-label="GRID AI mobile interface screen previews">
      <span className="case-card-number">01 / PRODUCT DESIGN</span>
      <div className="case-grid-cover-device case-grid-cover-device--left">
        <img src={screens[1]} alt="" loading="lazy" />
      </div>
      <div className="case-grid-cover-device case-grid-cover-device--main">
        <img src={screens[0]} alt="" loading="lazy" />
      </div>
      <div className="case-grid-cover-device case-grid-cover-device--right">
        <img src={screens[2]} alt="" loading="lazy" />
      </div>
      <span className="case-card-open" aria-hidden="true">
        <svg viewBox="0 0 24 24">
          <path d="M7 17 17 7M8 7h9v9" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </div>
  );
}
