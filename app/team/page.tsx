import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Heart, Mail, MapPin, Sparkles } from "lucide-react";
import { socials, teamMembers } from "@/lib/data";
import { PageCTA, PageHero, SectionIntro } from "@/components/InnerPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Meet the team",
  description: "Meet the students building LearnAI Forsyth and the welcoming AI education community around it.",
};

export default function TeamPage() {
  const founders = teamMembers.filter((member) => member.role === "Co-Founder");
  const openPositions = teamMembers.filter((member) => member.name === "Open Position");

  return (
    <>
      <PageHero
        variant="people"
        eyebrow="The people behind LearnAI"
        title={<>Students first.<br /><span>Founders second.</span></>}
        description="We are learning while we lead, sharing what we know on social media, and building the workshops we wish had existed for us."
      >
        <div className="team-polaroid-stack">
          {founders.map((founder, index) => <figure key={founder.name} className={`team-polaroid team-polaroid-${index + 1}`}><Image src={founder.image!} alt={founder.name} width={190} height={220} priority={index === 1} /><figcaption>{founder.name.split(" ")[0]}</figcaption></figure>)}
          <span className="team-stack-note">built together ↗</span>
        </div>
      </PageHero>

      <section className="inner-section">
        <div className="inner-shell">
          <SectionIntro eyebrow="Co-founders" title="Three students. One shared itch." description="We kept seeing people either overwhelmed by AI or oversold on it. LearnAI is our attempt to build a more honest middle." />
          <div className="founder-editorial-grid">
            {founders.map((founder, index) => (
              <article key={founder.name}>
                <div className="founder-editorial-photo"><Image src={founder.image!} alt={founder.name} width={390} height={470} sizes="(max-width: 720px) 100vw, 33vw" /><span>0{index + 1}</span></div>
                <p>{founder.role}</p><h2>{founder.name}</h2><p>{founder.bio}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="team-principles">
        <div className="inner-shell"><div><p className="section-kicker">How we try to show up</p><h2>Ambitious about the mission.<br />Uncomplicated with people.</h2></div><div className="team-principle-list"><article><Sparkles aria-hidden="true" /><div><h3>Say the clear thing</h3><p>If an explanation only works for experts, it is not finished yet.</p></div></article><article><Heart aria-hidden="true" /><div><h3>Make people feel capable</h3><p>As we design the first workshop, the emotional outcome matters as much as the technical one.</p></div></article><article><MapPin aria-hidden="true" /><div><h3>Stay close to home</h3><p>We want to grow by becoming genuinely useful to the Forsyth community around us.</p></div></article></div></div>
      </section>

      <section className="inner-section inner-alt">
        <div className="inner-shell">
          <SectionIntro eyebrow="There is room at the table" title="The team is not finished." description="We are looking for people who can bring experience, care, and a perspective our founding team does not have yet." />
          <div className="team-open-grid">
            {openPositions.map((position, index) => <article key={position.role}><span>Open / 0{index + 1}</span><h3>{position.role}</h3><p>{position.bio}</p><Link href="/join">See the role <ArrowRight aria-hidden="true" /></Link></article>)}
            <article className="team-open-wildcard"><Mail aria-hidden="true" /><h3>Something we did not think of?</h3><p>Good teams are shaped by the people who raise their hand before a perfect title exists.</p><a href={`mailto:${socials.email}?subject=I%20want%20to%20help%20LearnAI`}>Introduce yourself <ArrowRight aria-hidden="true" /></a></article>
          </div>
        </div>
      </section>

      <PageCTA variant="people" eyebrow="A small team can start it" title={<>A community is what<br />makes it last.</>} description="Volunteer, teach, organize, create, or simply help us reach someone who needs a friendlier way into AI." primary={{ label: "Explore open roles", href: "/join" }} secondary={{ label: "Read our story", href: "/about" }} />
    </>
  );
}
