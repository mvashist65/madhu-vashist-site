import Link from "next/link";
import { person } from "@/data/profile";

const links: { href: string; label: string; optional?: boolean }[] = [
  { href: "/#about", label: "About" },
  { href: "/#journey", label: "Journey" },
  { href: "/#credentials", label: "Credentials", optional: true },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/#contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className="site-header">
      <div className="wrap site-header__inner">
        <Link href="/" className="wordmark" aria-label={`${person.name}, home`}>
          <span className="wordmark__mark" aria-hidden="true">
            MSV
          </span>
          <span className="wordmark__name">{person.name}</span>
        </Link>
        <nav aria-label="Main">
          <ul className="nav">
            {links.map((link) => (
              <li key={link.href} className={link.optional ? "nav__optional" : undefined}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
