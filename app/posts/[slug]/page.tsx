import type { Metadata } from 'next';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { posts, getPost, getRelatedPosts } from '@/content/posts';
import { ArticleTools } from '@/components/ArticleTools';
import { ReadingProgress } from '@/components/ReadingProgress';
import { PostCard } from '@/components/PostCard';
import { JsonLd } from '@/components/JsonLd';
import { absoluteUrl, imageUrl, photo, photoSet, SITE_NAME } from '@/content/site';
import { breadcrumbs, pageMetadata } from '@/content/seo';
import { authorPath, topicPath } from '@/content/taxonomy';

export const dynamicParams = false;
export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const meta = pageMetadata({ title: post.title, description: post.description, path: `/posts/${post.slug}/`, image: imageUrl(post.image), imageWidth: 2048, imageHeight: 1152, keywords: post.tags, type: 'article', absoluteTitle: post.title.length > 50 });
  return {
    ...meta,
    keywords: post.tags,
    authors: [{ name: post.author, url: absoluteUrl(authorPath(post.author)) }],
    openGraph: { ...meta.openGraph, type: 'article', publishedTime: post.date, modifiedTime: post.updated ?? post.date, authors: [absoluteUrl(authorPath(post.author))], section: post.category, tags: post.tags },
  };
}


function faqSchema(slug: string) {
  try {
    const mdx = readFileSync(join(process.cwd(), 'content/posts', `${slug}.mdx`), 'utf8');
    const section = mdx.split(/## Frequently asked questions/i)[1]?.split(/\n## /)[0];
    if (!section) return null;
    const items = [...section.matchAll(/### (.+)\n+([\s\S]*?)(?=\n### |$)/g)]
      .map((m) => ({ q: m[1].trim(), a: m[2].replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[*_`#>]/g, '').replace(/\s+/g, ' ').trim() }))
      .filter((item) => item.q && item.a);
    if (!items.length) return null;
    return { '@type': 'FAQPage', mainEntity: items.map((item) => ({ '@type': 'Question', name: item.q, acceptedAnswer: { '@type': 'Answer', text: item.a } })) };
  } catch { return null; }
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const Content = post.Content;
  const related = getRelatedPosts(post);
  const url = absoluteUrl(`/posts/${post.slug}/`);
  const faq = faqSchema(post.slug);
  const schema = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'BlogPosting', headline: post.title, description: post.description, image: [{ '@type': 'ImageObject', url: imageUrl(post.image), width: 2048, height: 1152 }], datePublished: post.date, dateModified: post.updated ?? post.date, author: { '@type': 'Organization', name: post.author, url: absoluteUrl(authorPath(post.author)) }, publisher: { '@type': 'Organization', name: SITE_NAME, url: absoluteUrl('/'), logo: { '@type': 'ImageObject', url: absoluteUrl('/icons/icon-512.png') } }, mainEntityOfPage: url, url, articleSection: post.category, keywords: post.tags.join(', '), timeRequired: `PT${post.readTime}M`, wordCount: post.readTime * 200, inLanguage: 'en', isPartOf: { '@type': 'WebSite', '@id': absoluteUrl('/#website'), name: SITE_NAME, url: absoluteUrl('/') } },
    breadcrumbs([['Home', '/'], [post.category, topicPath(post.category)], [post.title, `/posts/${post.slug}/`]]),
    ...(faq ? [faq] : []),
  ] };
  return <main className="article-page"><JsonLd data={schema}/><ReadingProgress/><div className="wrap article-wrap">
    <div className="article-breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/#stories">Stories</Link><span>/</span><Link href={topicPath(post.category)}>{post.category}</Link></div>
    <header className="article-header"><span className="tag">{post.category} · {post.readTime} MIN READ</span><h1>{post.title}</h1><p>{post.description}</p><div className="article-byline"><span className="mini">{post.authorInitials}</span><Link href={authorPath(post.author)} rel="author"><strong>{post.author}</strong></Link><span>·</span><time dateTime={post.date}>{new Date(`${post.date}T12:00:00`).toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'})}</time><span>·</span><span>{post.readTime} min read</span></div></header>
    <div className="article-cover"><img src={photo(post.image, 1600)} srcSet={photoSet(post.image, [640, 1100, 1600])} sizes="(max-width: 1120px) 100vw, 1120px" width={1600} height={900} fetchPriority="high" alt={post.title}/></div>
    <div className="article-layout"><aside className="article-aside"><div className="aside-sticky"><span className="aside-label">IN THIS STORY</span><a href="#article-content">Start reading</a><a href="#related">Related stories</a><div className="aside-share"><span className="aside-label">SHARE</span><ArticleTools title={post.title}/></div></div></aside><article className="article-content" id="article-content"><Content/><ArticleTools title={post.title}/><div className="author-box"><div className="editor-avatar">{post.authorInitials}</div><div><strong><Link href={authorPath(post.author)}>{post.author}</Link></strong><p>The Compiler Academy team writes clear, research-based guides to computer science and technology.</p></div></div></article></div>
    <section className="related-section" id="related"><div className="section-head"><div><div className="eyebrow">Keep exploring</div><h2>More like this.</h2></div><Link className="read-link" href="/#stories">All stories ↗</Link></div><div className="post-grid">{related.map(({ Content: _, ...item }) => <PostCard key={item.slug} post={item}/>)}</div></section>
  </div></main>;
}
