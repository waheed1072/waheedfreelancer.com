import Link from "next/link";
import site, { waLink } from "../site.config";
import { BrandMark } from "./Header";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <Link href="/" className="brand"><BrandMark />Waheed Arshad</Link>
            <p>Excel, VBA and AI automation for businesses that want their data to work for them. {site.projects} projects delivered for clients worldwide.</p>
          </div>
          <div>
            <h3>Explore</h3>
            <ul>
              <li><Link href="/services/">Services</Link></li>
              <li><Link href="/projects/">Projects</Link></li>
              <li><Link href="/blog/">Blog</Link></li>
              <li><Link href="/about/">About</Link></li>
              <li><Link href="/services/#excel-training">Excel Training</Link></li>
              <li><Link href="/#websites">Small business websites</Link></li>
            </ul>
          </div>
          <div>
            <h3>Get in touch</h3>
            <ul>
              <li><a href={waLink()} target="_blank" rel="noopener">WhatsApp</a></li>
              <li><Link href="/contact/">Contact page</Link></li>
              {site.linkedin && <li><a href={site.linkedin} target="_blank" rel="noopener">LinkedIn</a></li>}
              {site.email && <li><a href={`mailto:${site.email}`}>Email</a></li>}
            </ul>
          </div>
          <div>
            <h3>Legal</h3>
            <ul>
              <li><Link href="/privacy-policy/">Privacy policy</Link></li>
              <li><Link href="/affiliate-disclosure/">Affiliate disclosure</Link></li>
              <li><Link href="/disclaimer/">Disclaimer</Link></li>
              <li><Link href="/terms/">Terms of use</Link></li>
              <li><Link href="/cookie-policy/">Cookie policy</Link></li>
            </ul>
          </div>
        </div>
        <div className="foot-note">
          <span>© {year} {site.name}. All rights reserved. <a href="/sitemap.xml">Sitemap</a></span>
          <span>Some blog links are affiliate links. <Link href="/affiliate-disclosure/">Learn more</Link></span>
        </div>
      </div>
    </footer>
  );
}
