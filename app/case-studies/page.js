"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const CASE_STUDIES = [
  {
    number: "01",
    slug: "grid-ai",
    title: "GRID AI",
    category: "ENTERPRISE SAAS · AI-POWERED SALES INTELLIGENCE",
    summary:
      "Turning complex CPG sales signals into clear, timely decisions for retailers, distributors and sales leaders.",
    contribution: "Product design · UX strategy · Interaction design · Prototyping",
    tags: ["B2B SaaS", "AI workflows", "Sales intelligence"],
    accent: "blue",
  },
  {
    number: "02",
    slug: "k-club",
    title: "K CLUB",
    category: "STREAMING · DIGITAL ENTERTAINMENT",
    summary:
      "Designing a viewing experience around the content beyond the final cut, from discovery to an engaging watch journey.",
    contribution: "Product design · Mobile experience · User flows",
    tags: ["Streaming", "Mobile", "Entertainment"],
    accent: "violet",
  },
  {
    number: "03",
    slug: "vaayum-technologies",
    title: "VAAYUM TECHNOLOGIES",
    category: "CORPORATE WEBSITE · CLEAN ENERGY",
    summary:
      "Creating a clear digital presence for an energy technology company and its product ecosystem.",
    contribution: "Website UX · Visual design · Responsive layouts",
    tags: ["Website design", "Responsive", "Clean energy"],
    accent: "green",
  },
];

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function CaseStudiesPage() {
  const pageRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".case-index-card", {
        y: 42,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: ".case-index-grid", start: "top 82%", once: true },
      });
    }, pageRef);
    return () => ctx.revert();
  }, []);

  return (
    <main id="case-studies-page" ref={pageRef}>
      <header className="case-page-hero">
        <p className="case-eyebrow">A selection of product design work</p>
        <h1>Case studies<span>.</span></h1>
        <div className="case-hero-bottom">
          <p>
            I turn complex problems into thoughtful digital experiences.
            Explore the thinking, decisions and design work behind selected projects.
          </p>
          <span>01 — 03 / SELECTED WORK</span>
        </div>
      </header>

      <section className="case-index-grid" aria-label="Selected case studies">
        {CASE_STUDIES.map((study) => (
          <Link
            href={`/case-studies/${study.slug}`}
            className={`case-index-card case-${study.accent}`}
            key={study.slug}
          >
            <div className="case-card-visual">
              <span className="case-card-number">{study.number}</span>
              <div className="case-visual-orbit case-orbit-one" />
              <div className="case-visual-orbit case-orbit-two" />
              <div className="case-visual-panel">
                <span>{study.category.split(" · ")[0]}</span>
                <strong>{study.title}</strong>
                <small>PRODUCT EXPERIENCE / {study.number}</small>
              </div>
              <span className="case-card-open"><Arrow /></span>
            </div>
            <div className="case-card-copy">
              <div>
                <p className="case-eyebrow">{study.category}</p>
                <h2>{study.title}</h2>
              </div>
              <p className="case-card-summary">{study.summary}</p>
              <p className="case-contribution">{study.contribution}</p>
              <div className="case-tags">
                {study.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
              <span className="case-read-link">READ CASE STUDY <Arrow /></span>
            </div>
          </Link>
        ))}
      </section>

      <section className="case-process">
        <p className="case-eyebrow">HOW I APPROACH A PROBLEM</p>
        <h2>Understand first.<br />Design with purpose.</h2>
        <div className="case-process-steps">
          {[
            ["01", "Empathise", "Understand users, context and the real friction."],
            ["02", "Define", "Frame the problem and align user and business needs."],
            ["03", "Ideate", "Explore flows, structures and possible solutions."],
            ["04", "Prototype", "Make ideas tangible and test the experience."],
            ["05", "Validate", "Use feedback to refine the work and next steps."],
          ].map(([number, title, text]) => (
            <div className="case-process-step" key={number}>
              <span>{number}</span><h3>{title}</h3><p>{text}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
