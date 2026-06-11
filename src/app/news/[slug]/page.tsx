import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { newsPosts, getNewsPostBySlug } from "@/lib/data";
import { Badge } from "@/components/core/Badge";
import { Button } from "@/components/core/Button";
import styles from "./article.module.css";

interface Props { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return newsPosts.map(p => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getNewsPostBySlug(slug);
  if (!post) return {};
  return { title: post.title, description: post.excerpt };
}

export default async function NewsArticlePage({ params }: Props) {
  const { slug } = await params;
  const post = getNewsPostBySlug(slug);
  if (!post) notFound();

  return (
    <div>
      <div className={styles.hero}>
        <img src={post.image} alt={post.title} className={styles.heroImg} />
        <div className={styles.heroScrim} />
        <div className={styles.heroContent}>
          <div className={styles.meta}>
            <Badge tone="neutral">{post.category}</Badge>
            <span className={styles.date}>{post.date}</span>
          </div>
          <h1 className={styles.heroTitle}>{post.title}</h1>
        </div>
      </div>

      <article className={styles.article}>
        <p className={styles.lead}>{post.excerpt}</p>
        <div className={styles.body}>
          {post.body.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
        <div className={styles.back}>
          <Button variant="secondary" href="/news">← All news</Button>
        </div>
      </article>
    </div>
  );
}
