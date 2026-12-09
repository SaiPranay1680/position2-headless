type CmsTextProps = {
  value?: string | null;
  as?: "p" | "h1" | "h2" | "h3" | "div" | "span";
  className?: string;
};

/** Renders CMS text that may include <br /> tags from ACF textareas. */
export function CmsText({ value, as: Tag = "p", className }: CmsTextProps) {
  if (!value) return null;

  const html = value.replace(/\r\n/g, "\n");

  return (
    <Tag className={className} dangerouslySetInnerHTML={{ __html: html }} />
  );
}
