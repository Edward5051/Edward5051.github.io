import type { ReactNode } from "react";

type PanelProps = {
  className?: string;
  /** Background drawing. Decorative, so it has no alt text. */
  art?: string;
  children?: ReactNode;
};

type PanelLinkProps = PanelProps & { href: string };

function Art({ src }: { src?: string }) {
  return src ? <img className="panel-art" src={src} alt="" /> : null;
}

export function Panel({ className = "", art, children }: PanelProps) {
  return (
    <section className={`panel ${className}`}>
      <Art src={art} />
      {children}
    </section>
  );
}

export function PanelLink({ className = "", art, href, children }: PanelLinkProps) {
  const external = href.startsWith("http");
  return (
    <a
      className={`panel panel-link ${className}`}
      href={href}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
    >
      <Art src={art} />
      {children}
    </a>
  );
}

export function Bubble({ className = "", children }: { className?: string; children: ReactNode }) {
  return <p className={`bubble ${className}`}>{children}</p>;
}
