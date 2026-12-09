import type { AcfLink } from "@/lib/home";

type CmsLinkProps = {
  link: AcfLink;
  className?: string;
  fallbackTitle?: string;
};

export function CmsLink({
  link,
  className,
  fallbackTitle = "Learn more",
}: CmsLinkProps) {
  if (!link?.url) return null;

  return (
    <a
      href={link.url}
      target={link.target || undefined}
      rel={link.target === "_blank" ? "noopener noreferrer" : undefined}
      className={className}
    >
      {link.title || fallbackTitle}
    </a>
  );
}
