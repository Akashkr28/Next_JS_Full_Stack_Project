import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/topics", label: "Topics" },
  { href: "/resources", label: "Resources" }
];

export function Header() {
  return (
    <header className="site-header">
      <Link className="brand" href="/">
        StudyFlow
      </Link>
      <nav aria-label="Main navigation">
        {links.map((link) => (
          <Link key={link.href} href={link.href}>
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
