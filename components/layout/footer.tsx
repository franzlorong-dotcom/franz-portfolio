import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-32 border-t border-border">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-5 py-8 text-sm text-subtle sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="font-mono text-xs uppercase tracking-wider">
          © {new Date().getFullYear()} Franz
        </p>
        <div className="flex gap-5">
          <FooterLink href="mailto:franzlorong@gmail.com">Email</FooterLink>
          <FooterLink href="https://linkedin.com/in/franz" external>
            LinkedIn
          </FooterLink>
          <FooterLink href="https://x.com/franz" external>
            X
          </FooterLink>
        </div>
      </div>
    </footer>
  );
}

function FooterLink({
  href,
  external,
  children,
}: {
  href: string;
  external?: boolean;
  children: React.ReactNode;
}) {
  const className =
    "transition-colors hover:text-foreground";
  return external ? (
    <a href={href} target="_blank" rel="noreferrer" className={className}>
      {children}
    </a>
  ) : (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
