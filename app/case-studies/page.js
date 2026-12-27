"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import CaseStudyCover from "@/components/CaseStudies/CaseStudyCover";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const studies = [
  { id:"01", slug:"grid-ai", title:"GRID AI", type:"ENTERPRISE SAAS · AI-POWERED SALES INTELLIGENCE", description:"Turning complex CPG sales signals into clear, timely decisions for retailers, distributors and sales leaders.", role:"Product design · UX strategy · Interaction design", tags:["B2B SaaS","AI workflows","Sales intelligence"], tone:"grid" },
  { id:"02", slug:"k-club", title:"K CLUB", type:"STREAMING · DIGITAL ENTERTAINMENT", description:"Designing a viewing experience around the content beyond the final cut, from discovery to an engaging watch journey.", role:"Product design · Mobile experience · User flows", tags:["Streaming","Mobile","Entertainment"], tone:"club" },
  { id:"03", slug:"vaayum-technologies", title:"VAAYUM TECHNOLOGIES", type:"CORPORATE WEBSITE · CLEAN ENERGY", description:"Creating a clear digital presence for an energy technology company and its product ecosystem.", role:"Website UX · Visual design · Responsive layouts", tags:["Website design","Responsive","Clean energy"], tone:"vaayum" },
];

function Arrow() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

export default function CaseStudiesPage() {
  const root = useRef(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".case-index-card", { y:42, opacity:0, duration:.8, stagger:.12, ease:"power3.out", scrollTrigger:{trigger:".case-index-grid",start:"top 82%",once:true} });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <main id="case-studies-page" ref={root}>
      <header className="case-page-hero">
        <p className="case-eyebrow">A SELECTION OF PRODUCT DESIGN WORK</p>
        <h1>Case studies<span>.</span></h1>
        <div className="case-hero-bottom">
          <p>I turn complex problems into thoughtful digital experiences. Explore the thinking, decisions and design work behind selected projects.</p>
          <span>01 — 03 / SELECTED WORK</span>
        </div>
      </header>
      <section className="case-index-grid" aria-label="Selected case studies">
        {studies.map((study) => (
          <Link href={"/case-studies/"+study.slug} className={"case-index-card case-"+study.tone} key={study.slug}>
            {study.slug === "grid-ai" ? (
              <CaseStudyCover />
            ) : (
              <div className="case-card-visual">
                <span className="case-card-number">{study.id}</span>
                <div className="case-visual-orbit case-orbit-one" />
                <div className="case-visual-orbit case-orbit-two" />
                <div className="case-visual-panel">
                  <span>{study.type.split(" · ")[0]}</span>
                  <strong>{study.title}</strong>
                  <small>PRODUCT EXPERIENCE / {study.id}</small>
                </div>
                <span className="case-card-open"><Arrow /></span>
              </div>
            )}
            <div className="case-card-copy">
              <div><p className="case-eyebrow">{study.type}</p><h2>{study.title}</h2></div>
              <p className="case-card-summary">{study.description}</p>
              <p className="case-contribution">{study.role}</p>
              <div className="case-tags">{study.tags.map((tag)=><span key={tag}>{tag}</span>)}</div>
              <span className="case-read-link">READ CASE STUDY <Arrow /></span>
            </div>
          </Link>
        ))}
      </section>
      <section className="case-process">
        <p className="case-eyebrow">HOW I APPROACH A PROBLEM</p>
        <h2>Understand first.<br />Design with purpose.</h2>
        <div className="case-process-steps">
          {[["01","Empathise","Understand users, context and the real friction."],["02","Define","Frame the problem and align user and business needs."],["03","Ideate","Explore flows, structures and possible solutions."],["04","Prototype","Make ideas tangible and test the experience."],["05","Validate","Use feedback to refine the work and next steps."]].map(([n,t,d])=><div className="case-process-step" key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></div>)}
        </div>
      </section>
    </main>
  );
}
