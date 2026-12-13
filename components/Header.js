import Link from "next/link";
import { waLink } from "../site.config";

export const navItems = [
  { href: "/services/", label: "Services" },
  { href: "/projects/", label: "Projects" },
  { href: "/about/", label: "About" },
  { href: "/blog/", label: "Blog" },
];

export function BrandMark() {
  // Logo: green tile with a "W" and a yellow Excel-style fill handle.
  return (
    <svg className="brand-mark" viewBox="0 0 40 40" aria-hidden="true" focusable="false">
      <defs>
        <mask id="wa-logo-cut">
          <rect width="40" height="40" fill="#fff" />
          <rect x="26.4" y="26.4" width="13.2" height="13.2" rx="3.3" fill="#000" />
        </mask>
      </defs>
      <rect className="bm-tile" x="1" y="1" width="33" height="33" rx="7" fill="#0f4d2f" mask="url(#wa-logo-cut)" />
      <path d="M8.5 11 L13.6 25.5 L17.5 15.5 L21.4 25.5 L26.5 11" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="28.6" y="28.6" width="8.8" height="8.8" rx="2" fill="#f5c842" />
    </svg>
  );
}

export default function Header() {
  return (
    <header className="site-header">
      <div className="wrap">
        <Link href="/" className="brand"><BrandMark />Waheed Arshad</Link>
        <nav className="nav" aria-label="Main">
          {navItems.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}
          <Link href="/contact/">Contact</Link>
          <a className="btn wa" href={waLink()} target="_blank" rel="noopener">WhatsApp me</a>
        </nav>
        <details className="menu">
          <summary>Menu</summary>
          <div className="menu-panel">
            {navItems.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}
            <Link href="/contact/">Contact</Link>
            <a href={waLink()} target="_blank" rel="noopener">WhatsApp me</a>
          </div>
        </details>
      </div>
    </header>
  );
}
