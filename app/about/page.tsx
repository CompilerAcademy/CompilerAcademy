import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbs, pageMetadata } from '@/content/seo';
import { absoluteUrl, SITE_NAME } from '@/content/site';
import { authors, authorPath } from '@/content/taxonomy';

const description = `${SITE_NAME} publishes clear, research-based guides to computer science and technology for readers everywhere.`;

export const metadata = pageMetadata({ title: 'About', description, path: '/about/' });

export default function AboutPage() {
  const schema = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'AboutPage', name: `About ${SITE_NAME}`, description, url: absoluteUrl('/about/') },
    breadcrumbs([['Home', '/'], ['About', '/about/']]),
  ] };
  return <main className="article-page"><JsonLd data={schema}/><div className="wrap article-wrap">
    <div className="article-breadcrumb"><Link href="/">Home</Link><span>/</span><span>About</span></div>
    <header className="article-header"><span className="tag">A note from the editors</span><h1>About {SITE_NAME}</h1><p>{description}</p></header>
    <div className="article-layout"><span/><div className="article-content">
      <p>We believe hard ideas deserve clear explanations. We publish with intention, stay curious, and put readers first.</p>
      <h2 className="article-h2">Our writers</h2>
      <ul>{authors.map((author) => <li key={author.slug}><Link className="article-link" href={authorPath(author.name)}>{author.name}</Link></li>)}</ul>
    </div></div>
  </div></main>;
}
