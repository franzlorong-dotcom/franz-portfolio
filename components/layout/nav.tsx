import Link from "next/link";
import { ThemeToggle } from "./theme-toggle";

// Top nav. Anchor links jump to homepage sections;
// /writing is a separate route.
export function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <nav className="mx-auto flex h-14 max-w-5xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="font-serif text-lg tracking-tight text-foreground transition-opacity hover:opacity-70"
        >
          Franz
        </Link>

        <div className="flex items-center gap-1 text-sm">
          <NavLink href="/#work">Work</NavLink>
          <NavLink href="/#about">About</NavLink>
          <NavLink href="/#services">Services</NavLink>
          <NavLink href="/writing">Writing</NavLink>
          <NavLink href="/#contact">Contact</NavLink>
          <span className="ml-1">
            <ThemeToggle />
          </span>
        </div>
      </nav>
    </header>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="hidden rounded-md px-3 py-1.5 text-subtle transition-colors hover:text-foreground sm:inline-block"
    >
      {children}
    </Link>
  );
}
