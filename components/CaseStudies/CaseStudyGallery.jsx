"use client";

import { useEffect, useState } from "react";

const screens = [
  {
    id: "retailer-alert",
    src: "/figma-screens/grid-ai-retailer-alert.png.b64",
    label: "01 / RETAILER MOBILE",
    title: "A sales alert with a next step",
    description:
      "Performance pace, local best sellers and a clear upstock action are brought together in one retailer-facing view.",
  },
  {
    id: "retailer-list",
    src: "/figma-screens/grid-ai-retailer-list.png.b64",
    label: "02 / PERFORMANCE DETAIL",
    title: "A clearer view of the sales gap",
    description:
      "A detailed retailer list makes it easier to compare achieved sales, expected pace and the size of each gap.",
  },
  {
    id: "nsm-chat",
    src: "/figma-screens/grid-ai-nsm-chat.png.b64",
    label: "03 / LEADERSHIP WORKFLOW",
    title: "Sales conversations in one place",
    description:
      "A leadership-oriented chat view brings team conversations, alerts and follow-ups into the same workspace.",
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

        if (!cancelled) {
          setImages(Object.fromEntries(entries));
        }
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
          A few views from the GRID AI Figma explorations, showing how sales
          signals become useful actions across different roles.
        </p>
      </div>

      <div className="case-screen-gallery-grid">
        {screens.map((screen) => (
          <figure className="case-screen-card" key={screen.id}>
            <div className="case-screen-image">
              {images[screen.id] ? (
                <img
                  src={images[screen.id]}
                  alt={screen.title + " — GRID AI interface design"}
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
        These are product design screens from the Figma prototype. Numbers and
        names visible inside the interface are illustrative sample content, not
        published business results.
      </p>
    </section>
  );
}
