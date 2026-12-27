import Link from 'next/link';
import { BASE_PATH } from '@/content/site';

export function Footer() {
  return <footer className="footer"><div className="wrap"><div className="footer-grid">
    <div><Link className="brand" href="/"><span className="brand-mark">C</span> Compiler Academy.</Link><p>Computer science and technology, explained clearly for curious readers everywhere.</p><div className="socials"><a href="https://meridianparagon.com">Free Tools ↗</a><a href="https://github.com/CompilerAcademy">GitHub ↗</a></div></div>
    <div><h4>Explore</h4><Link href="/#stories">Latest stories</Link><Link href="/#topics">Topics</Link><Link href="/about/">Our story</Link><Link href="/#newsletter">Newsletter</Link><a href="https://meridianparagon.com">Free Tools</a></div>
    <div><h4>Discover</h4><Link href="/topics/computer-fundamentals/">Computer Fundamentals</Link><Link href="/topics/programming/">Programming</Link><Link href="/topics/cybersecurity/">Cybersecurity</Link><Link href="/topics/artificial-intelligence/">Artificial Intelligence</Link></div>
    <div><h4>The details</h4><a href="https://meridianparagon.com">Free Tools ↗</a><Link href="/about/">About</Link><a href={`${BASE_PATH}/rss.xml`}>RSS feed</a></div>
  </div><div className="footer-bottom"><span>© {new Date().getFullYear()} Compiler Academy. Made with curiosity.</span><span>Independent thinking for a changing world.</span></div></div></footer>;
}
