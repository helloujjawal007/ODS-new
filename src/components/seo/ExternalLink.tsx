import type { AnchorHTMLAttributes, ReactNode } from "react";

export type ExternalLinkPolicy = "dofollow" | "nofollow" | "ugc" | "sponsored";

interface ExternalLinkProps
  extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "rel" | "target"> {
  href: string;
  policy?: ExternalLinkPolicy;
  children: ReactNode;
}

/**
 * Standard SEO-compliant external anchor component.
 * - "dofollow": Authoritative editorial/documentation references omit `nofollow` per HTML/Google SEO standards.
 * - "nofollow": Utility, social, chat, or non-endorsed tool links include `nofollow`.
 */
export function buildExternalRel(policy: ExternalLinkPolicy = "dofollow"): string {
  switch (policy) {
    case "nofollow":
      return "noopener noreferrer nofollow";
    case "ugc":
      return "noopener noreferrer nofollow ugc";
    case "sponsored":
      return "noopener noreferrer nofollow sponsored";
    case "dofollow":
    default:
      return "noopener noreferrer";
  }
}

export default function ExternalLink({
  href,
  policy = "dofollow",
  children,
  ...props
}: ExternalLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel={buildExternalRel(policy)}
      {...props}
    >
      {children}
    </a>
  );
}
