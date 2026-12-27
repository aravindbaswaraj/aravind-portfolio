"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const items = [
  { title: "GRID AI", type: "Enterprise SaaS · AI workflows", href: "/case-studies/grid-ai", text: "From complex sales signals to clear next steps." },
  { title: "K CLUB", type: "Streaming · Digital entertainment", href: "/case-studies/k-club", text: "A viewing experience beyond the final cut." },
  { title: "VAAYUM TECHNOLOGIES", type: "Corporate website · Clean energy", href: "/case-studies/vaayum-technologies", text: "A clear digital story for an energy technology brand." },
];

export default function CaseStudiesPreview() {
  return (
    <section id="case-studies" className="case-preview">
      <div className="case-preview-head">
        <p className="case-eyebrow">BEHIND THE INTERFACE</p>
        <h2>case studies<span>.</span></h2>
        <Link href="/case-studies">VIEW ALL <ArrowUpRight size={18} /></Link>
      </div>
      <div className="case-preview-grid">
        {items.map((item, index) => (
          <Link href={item.href} key={item.href} className="case-preview-item">
            <span className="case-preview-index">0{index + 1}</span>
            <div><p>{item.type}</p><h3>{item.title}</h3><span>{item.text}</span></div>
            <ArrowUpRight className="case-preview-arrow" size={22} />
          </Link>
        ))}
      </div>
    </section>
  );
}
