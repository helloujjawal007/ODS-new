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
export function buildExternalRel(policy: ExternalLinkPolicy = "nofollow"): string {
  switch (policy) {
    case "ugc":
      return "noopener noreferrer nofollow ugc";
    case "sponsored":
      return "noopener noreferrer nofollow sponsored";
    case "dofollow":
      return "noopener noreferrer";
    case "nofollow":
    default:
      return "noopener noreferrer nofollow";
  }
}

export default function ExternalLink({
  href,
  policy = "nofollow",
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
