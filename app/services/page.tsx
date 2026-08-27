import { ArrowRight, Bot, Check, HeartHandshake, MessageSquare, Rocket, ShieldCheck, Workflow } from "lucide-react";
import { services, socials } from "@/lib/data";
import { PageCTA, PageHero, SectionIntro } from "@/components/InnerPage";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Community builds", description: "Staff-tested AI assistant prototypes built by LearnAI students for Forsyth County organizations." };
const icons = { "the-place": Bot, "bald-ridge-lodge": ShieldCheck, "mentor-me": Workflow } as const;
const contactHref = `mailto:${socials.email}?subject=Project%20idea%20for%20LearnAI%20Forsyth`;
const processSteps = [[MessageSquare, "Listen to the need", "Start with the organization's real needs."], [Workflow, "Identify the application", "Find an AI use case that can be genuinely helpful."], [Bot, "Build a custom prototype", "Create a tool around organization-approved information."], [ShieldCheck, "Let staff test it", "Put a working version in the hands of the people it is for."], [Rocket, "Revise using feedback", "Improve the prototype from what the team learns in testing."], [Check, "Prepare for real-world use", "Support the next step, such as integration, maintenance, or deployment."]] as const;

export default function ServicesPage() {
  return <>
    <PageHero variant="blueprint" eyebrow="Community builds" title={<>Useful AI.<br /><span>Tested with real teams.</span></>} description="Learn AI builds practical, customized assistants around organization-approved information, then lets the people who will use them test and shape the result.">
      <div className="build-brief-card"><div className="brief-card-top"><span>Community project brief</span><span>Open</span></div><h3>A team has a question they answer again and again.</h3><div className="brief-arrow">down</div><div className="brief-solution"><Bot aria-hidden="true" /><div><strong>A tailored AI assistant</strong><span>Built around approved information and an organization's actual needs.</span></div></div><p>No buzzwords in the handoff. Promise.</p></div>
    </PageHero>
    <section className="inner-section inner-alt"><div className="inner-shell">
      <SectionIntro eyebrow="Selected projects" title={<>Real needs.<br /><span className="brand-gradient-text">Working prototypes.</span></>} description="These are the projects currently furthest along. Each was built around a specific organization, tested with its team, and refined using their feedback." />
      <div className="services-editorial-grid">{services.map((service, index) => { const Icon = icons[service.id]; return <article key={service.id} className={`service-editorial-card service-tone-${(index % 4) + 1}`}><div className="service-editorial-top"><span>0{index + 1}</span><Icon aria-hidden="true" /></div><p className="service-editorial-tag">{service.tagline}</p><h2>{service.title}</h2><p>{service.description}</p><ul>{service.deliverables.map((item) => <li key={item}><Check aria-hidden="true" /> {item}</li>)}</ul><p className="service-project-meta"><strong>Built with:</strong> {service.technology}</p><p className="service-project-status"><strong>Status:</strong> {service.status}</p></article>; })}</div>
    </div></section>
    <section className="inner-section"><div className="inner-shell service-process-grid"><SectionIntro eyebrow="How the work happens" title="Built in the open." description="We work alongside organizations from the first conversation through testing and preparation for real-world use." /><div className="service-process-list">{processSteps.map(([Icon, title, copy], index) => <article key={title}><span>0{index + 1}</span><Icon aria-hidden="true" /><div><h3>{title}</h3><p>{copy}</p></div></article>)}</div></div></section>
    <section className="inner-section inner-alt"><div className="inner-shell nonprofit-feature"><div className="nonprofit-feature-icon"><HeartHandshake aria-hidden="true" /></div><div><p className="section-kicker">Forsyth County organizations</p><h2>Start with the problem.</h2></div><div><p>We work with local organizations to move from a real problem to a customized AI tool they can test and use. Reach out if you have a practical need worth exploring.</p><a href={contactHref}>Tell us what would help <ArrowRight aria-hidden="true" /></a></div></div></section>
    <PageCTA variant="blueprint" eyebrow="No polished brief required" title={<>Start with the messy version<br />of the problem.</>} description="A conversation is enough to find out whether AI belongs in the solution. We will tell you honestly if it does not." primary={{ label: "Start a conversation", href: contactHref, external: true }} secondary={{ label: "Our learning roadmap", href: "/curriculum" }} />
  </>;
}
