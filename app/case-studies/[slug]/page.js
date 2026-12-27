import Link from "next/link";
import CaseStudyGallery from "@/components/CaseStudies/CaseStudyGallery";

const content = {
  "grid-ai": {
    title:"GRID AI",
    category:"ENTERPRISE SAAS · AI-POWERED SALES INTELLIGENCE",
    intro:"Designing a decision-support experience for the people who move consumer goods from brands to stores.",
    challenge:"Sales teams work across layers of targets, distributors, territories and retailers. Signals can be scattered across reports and tools, making it difficult to understand what needs attention and what action to take next.",
    role:"UI/UX Designer. Contributed to product UX from early concepts through flows, interface design and prototypes, working with product and engineering stakeholders.",
    process:[
      ["Understand the ecosystem","Mapped the needs of brand teams, sales leaders, distributors and retailers, alongside the hierarchy from national targets to outlet execution."],
      ["Make performance legible","Structured target, achieved, expected pace and gap into a clear story so users can understand what is happening."],
      ["Connect insight to action","Designed alert patterns that pair the signal with relevant next steps, such as fixing a plan, escalating to a manager or acting on suggested SKUs."],
      ["Design for each role","Considered how information and actions change across retailer, distributor, ASM, RSM and NSM audiences."]
    ],
    outputs:["Retailer pace and performance alerts","Top-selling products and suggested actions","Supplier issue reporting in chat","Distributor and sales-leader escalation patterns"],
    reflection:"The central design principle was to connect the AI message, supporting evidence and next action. An alert should help someone decide what to do, not simply add another notification.",
    caveat:"This case study describes the design work and intended workflow. Quantified business outcomes are not published because validated impact figures have not been supplied."
  },
  "k-club": {
    title:"K CLUB",
    category:"STREAMING · DIGITAL ENTERTAINMENT",
    intro:"A streaming concept built around the experience beyond the final cut.",
    challenge:"Traditional streaming journeys focus on the released title. K Club explores how audiences can discover additional footage and extended moments while keeping the core viewing journey easy to follow.",
    role:"UI/UX Designer. Worked on the product experience, information flow and interface design.",
    process:[
      ["Understand viewing intent","Considered how viewers move from discovering a title to deciding what they want to watch."],
      ["Structure the content","Organised the experience so the main release and supporting content can be explored without competing for attention."],
      ["Design the journey","Focused on clear navigation, content hierarchy and useful entry points into the viewing experience."],
      ["Refine the interface","Used prototypes and visual iterations to make the experience feel cohesive across screens."]
    ],
    outputs:["Content discovery","Title details","Main viewing journey","Extended and behind-the-scenes content"],
    reflection:"A richer catalogue still needs a simple hierarchy. Supporting content should add value to the main experience rather than distract from it.",
    caveat:"Project details are based on the available portfolio context. Add final product screens and validated outcomes before describing this as a completed launch."
  },
  "vaayum-technologies": {
    title:"VAAYUM TECHNOLOGIES",
    category:"CORPORATE WEBSITE · CLEAN ENERGY",
    intro:"A digital presence that helps people understand the company, its energy focus and its product ecosystem.",
    challenge:"A corporate website needs to communicate what a company does quickly while giving different audiences a clear path to explore its products, capabilities and purpose.",
    role:"UI/UX Designer. Worked on website structure, page design and visual communication.",
    process:[
      ["Clarify the story","Organised the content around the company, its energy focus and the products it offers."],
      ["Create a clear hierarchy","Used page structure and visual emphasis to help visitors scan key messages and find relevant information."],
      ["Design responsive layouts","Considered how content and navigation adapt across desktop and mobile screen sizes."],
      ["Polish the visual system","Aligned typography, spacing, imagery and calls to action into a consistent website experience."]
    ],
    outputs:["Homepage and value proposition","Product overview","Company and purpose content","Responsive page layouts"],
    reflection:"The strongest corporate pages make the value proposition clear first, then let visitors explore supporting detail at their own pace.",
    caveat:"Add final screenshots and confirmed website outcomes before describing this case study as a completed launch."
  }
};

export default function CaseStudyDetail({ params }) {
  const study=content[params.slug];
  if(!study) return <main className="case-detail"><p>Case study not found.</p><Link href="/case-studies">Back to case studies</Link></main>;
  return (
    <main className="case-detail">
      <Link href="/case-studies" className="case-back-link">← ALL CASE STUDIES</Link>
      <header className="case-detail-hero">
        <p className="case-eyebrow">{study.category}</p>
        <h1>{study.title}<span>.</span></h1>
        <p className="case-detail-intro">{study.intro}</p>
      </header>
      {params.slug === "grid-ai" && <CaseStudyGallery />}
      <div className="case-detail-layout">
        <aside className="case-detail-aside"><span>PROJECT NOTES</span><p>MY ROLE<br /><strong>{study.role}</strong></p></aside>
        <div className="case-detail-content">
          <section><p className="case-eyebrow">01 / THE CHALLENGE</p><h2>The problem to solve</h2><p>{study.challenge}</p></section>
          <section><p className="case-eyebrow">02 / MY ROLE</p><h2>How I contributed</h2><p>{study.role}</p></section>
          <section><p className="case-eyebrow">03 / THE PROCESS</p><h2>From understanding to interface</h2><div className="case-detail-steps">{study.process.map(([title,body],i)=><article key={title}><span>0{i+1}</span><div><h3>{title}</h3><p>{body}</p></div></article>)}</div></section>
          <section><p className="case-eyebrow">04 / DESIGN OUTPUTS</p><h2>What the work covered</h2><ul className="case-output-list">{study.outputs.map((item)=><li key={item}>{item}</li>)}</ul></section>
          <section><p className="case-eyebrow">05 / REFLECTION</p><h2>What I learned</h2><p>{study.reflection}</p></section>
          <p className="case-editorial-note">{study.caveat}</p>
        </div>
      </div>
      <footer className="case-detail-footer"><p>More work, more ways to solve.</p><Link href="/case-studies">Explore all case studies ↗</Link></footer>
    </main>
  );
}
