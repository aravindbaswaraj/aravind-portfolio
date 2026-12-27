"use client";

import { useEffect, useState } from "react";

const screens = [
  {
    id: "sales-pace",
    src: "/figma-screens/grid-ai-sales-pace.png.b64",
    label: "01 / RETAILER SALES ALERT",
    title: "Turn the sales gap into an action",
    description:
      "The retailer alert connects expected pace, achieved sales and the gap with local best sellers and a clear upstock action.",
  },
  {
    id: "supplier-issue",
    src: "/figma-screens/grid-ai-supplier-issue.png.b64",
    label: "02 / RETAILER–DISTRIBUTOR CHAT",
    title: "Make issue reporting easier to follow",
    description:
      "A retailer can report missing stock in chat, with the supplier, affected products and quantities visible in context.",
  },
  {
    id: "talk-to-tso",
    src: "/figma-screens/grid-ai-talk-to-tso.png.b64",
    label: "03 / SALES SUPPORT",
    title: "Bring the next conversation into the flow",
    description:
      "The Talk to TSO interaction makes it possible to request support directly from the sales-performance conversation.",
  },
  {
    id: "nsm-chat",
    src: "/figma-screens/grid-ai-nsm-chat.png.b64",
    label: "04 / LEADERSHIP WORKSPACE",
    title: "Keep leadership conversations connected",
    description:
      "A leadership-level chat view brings team conversations and sales signals into one working space.",
  },
];

export default function CaseStudyGallery() {
  const [images, setImages] = useState({});
  const [loadFailed, setLoadFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function loadScreens() {
      try {
        const entries = await Promise.all(
          screens.map(async (screen) => {
            const response = await fetch(screen.src, { cache: "force-cache" });
            if (!response.ok) {
              throw new Error(`Unable to load design capture: ${screen.src}`);
            }
            const base64 = (await response.text()).trim();
            return [screen.id, `data:image/png;base64,${base64}`];
          })
        );

        if (!cancelled) setImages(Object.fromEntries(entries));
      } catch {
        if (!cancelled) setLoadFailed(true);
      }
    }

    loadScreens();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="case-screen-gallery" aria-labelledby="grid-screen-gallery-title">
      <div className="case-screen-gallery-heading">
        <div>
          <p className="case-eyebrow">SELECTED INTERFACE SCREENS</p>
          <h2 id="grid-screen-gallery-title">Inside the product<span>.</span></h2>
        </div>
        <p>
          A selection of mobile screens from the GRID AI Figma work, showing how
          sales intelligence, issue reporting and team support connect.
        </p>
      </div>

      <div className="case-screen-gallery-grid">
        {screens.map((screen) => (
          <figure className="case-screen-card" key={screen.id}>
            <div className="case-screen-image">
              {images[screen.id] ? (
                <img
                  src={images[screen.id]}
                  alt={screen.title + " — GRID AI mobile interface design"}
                  loading="lazy"
                />
              ) : (
                <div className="case-screen-loading" role="status">
                  {loadFailed ? "Screen preview unavailable" : "Loading Figma screen…"}
                </div>
              )}
            </div>
            <figcaption>
              <span>{screen.label}</span>
              <h3>{screen.title}</h3>
              <p>{screen.description}</p>
            </figcaption>
          </figure>
        ))}
      </div>

      <p className="case-screen-disclaimer">
        These captures are from the GRID AI Figma work. Figures and names shown
        inside the interfaces are illustrative sample content, not published
        business results.
      </p>
    </section>
  );
}
