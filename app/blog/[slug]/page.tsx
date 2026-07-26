import Link from "next/link";
import { ArrowLeft, ArrowRight, Calendar, Clock, User } from "lucide-react";
import { blogPosts } from "@/lib/data";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);
  return post ? { title: post.title, description: post.excerpt } : {};
}

function inlineFormat(text: string) {
  return text.split(/(\*\*[^*]+\*\*)/g).filter(Boolean).map((part, index) =>
    part.startsWith("**") && part.endsWith("**") ? <strong key={index}>{part.slice(2, -2)}</strong> : part,
  );
}

function ArticleBody({ content }: { content: string }) {
  const blocks = content.trim().split(/\n\s*\n/);
  return (
    <div className="article-body">
      {blocks.map((block, index) => {
        if (block.startsWith("## ")) return <h2 key={index}>{block.slice(3)}</h2>;
        const lines = block.split("\n");
        if (lines.every((line) => line.startsWith("- "))) {
          return <ul key={index}>{lines.map((line) => <li key={line}>{inlineFormat(line.slice(2))}</li>)}</ul>;
        }
        return <p key={index}>{inlineFormat(block)}</p>;
      })}
    </div>
  );
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) notFound();
  const otherPosts = blogPosts.filter((item) => item.slug !== slug).slice(0, 2);

  return (
    <>
      <header className="article-hero">
        <div className="article-hero-orbit" aria-hidden="true" />
        <div className="article-shell">
          <Link href="/blog" className="article-back"><ArrowLeft aria-hidden="true" /> Back to ideas</Link>
          <div className="article-tags">{post.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
          <h1>{post.title}</h1>
          <p>{post.excerpt}</p>
          <div className="article-byline"><span><User aria-hidden="true" /> {post.author}</span><span><Calendar aria-hidden="true" /> {post.date}</span><span><Clock aria-hidden="true" /> 4 minute read</span></div>
        </div>
      </header>

      <section className="article-section">
        <article className="article-shell">
          <div className="article-opening-mark" aria-hidden="true">✦</div>
          <ArticleBody content={post.content} />
          <div className="article-signoff"><span>— LearnAI Forsyth</span><p>Made for curious people in our community.</p></div>
        </article>
      </section>

      <section className="more-ideas">
        <div className="article-shell"><div className="more-ideas-heading"><p className="section-kicker">Keep reading</p><h2>More from the notebook</h2></div><div className="more-ideas-grid">{otherPosts.map((item) => <Link href={`/blog/${item.slug}`} key={item.slug}><span>{item.tags[0]}</span><h3>{item.title}</h3><p>{item.date}</p><ArrowRight aria-hidden="true" /></Link>)}</div></div>
      </section>
    </>
  );
}
