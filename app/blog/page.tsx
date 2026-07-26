import Link from "next/link";
import { ArrowRight, BookOpen, PenLine, Sparkles } from "lucide-react";
import { blogPosts } from "@/lib/data";
import { PageHero } from "@/components/InnerPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ideas",
  description: "Plain-English notes on AI, learning, classrooms, and community from LearnAI Forsyth.",
};

export default function BlogPage() {
  const [featured, ...rest] = blogPosts;

  return (
    <>
      <PageHero
        variant="editorial"
        eyebrow="Ideas from LearnAI"
        title={<>Writing for people<br /><span>with better things to do.</span></>}
        description="Useful notes on AI, classrooms, local work, and learning—without pretending every new tool changes civilization before lunch."
      >
        <div className="ideas-notebook-card">
          <div className="notebook-rings" aria-hidden="true">{Array.from({ length: 7 }).map((_, index) => <span key={index} />)}</div>
          <PenLine aria-hidden="true" /><p>In the margins</p><h3>Clarity is a form<br />of generosity.</h3><span>LearnAI editorial note · 001</span>
        </div>
      </PageHero>

      <section className="inner-section ideas-section">
        <div className="inner-shell">
          <p className="section-kicker">Featured read</p>
          <Link href={`/blog/${featured.slug}`} className="featured-essay">
            <div className="featured-essay-art"><BookOpen aria-hidden="true" /><span>READ / 01</span><div className="essay-orbit" aria-hidden="true" /></div>
            <div className="featured-essay-copy"><div>{featured.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><h2>{featured.title}</h2><p>{featured.excerpt}</p><footer><span>{featured.author} · {featured.date}</span><strong>Read the essay <ArrowRight aria-hidden="true" /></strong></footer></div>
          </Link>

          <div className="ideas-divider"><span>More from the notebook</span></div>
          <div className="essay-grid">
            {rest.map((post, index) => (
              <Link href={`/blog/${post.slug}`} key={post.slug}>
                <div className="essay-card-index">0{index + 2}</div>
                <div className="essay-card-tags">{post.tags.slice(0, 2).map((tag) => <span key={tag}>{tag}</span>)}</div>
                <h2>{post.title}</h2><p>{post.excerpt}</p>
                <footer><span>{post.author}</span><span>{post.date}</span><ArrowRight aria-hidden="true" /></footer>
              </Link>
            ))}
          </div>

          <div className="ideas-bottom-note"><Sparkles aria-hidden="true" /><div><h2>Have a question worth unpacking?</h2><p>The best LearnAI topics usually begin with something someone was almost embarrassed to ask.</p></div><a href="mailto:learnai.forsyth@gmail.com?subject=An%20idea%20for%20the%20LearnAI%20blog">Send us the question <ArrowRight aria-hidden="true" /></a></div>
        </div>
      </section>
    </>
  );
}
