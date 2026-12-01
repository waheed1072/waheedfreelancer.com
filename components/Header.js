import Link from "next/link";
import { waLink } from "../site.config";

export const navItems = [
  { href: "/services/", label: "Services" },
  { href: "/projects/", label: "Projects" },
  { href: "/about/", label: "About" },
  { href: "/blog/", label: "Blog" },
];

export function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <span /><span /><span /><span />
    </span>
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
