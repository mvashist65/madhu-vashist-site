import Link from "next/link";
import { person } from "@/data/profile";

const links: { href: string; label: string; short?: string; optional?: boolean }[] = [
  { href: "/#about", label: "About", optional: true },
  { href: "/#journey", label: "Journey" },
  { href: "/#twin", label: "Ask the twin", short: "Twin" },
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
                <Link href={link.href}>
                  {link.short ? (
                    <>
                      <span className="nav__full">{link.label}</span>
                      <span className="nav__short">{link.short}</span>
                    </>
                  ) : (
                    link.label
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
