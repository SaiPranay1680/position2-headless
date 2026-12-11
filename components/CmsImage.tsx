import Image, { type ImageProps } from "next/image";

type CmsImageProps = Omit<ImageProps, "src"> & {
  src: string;
};

/**
 * CMS images come from WordPress/Pantheon. Vercel's image optimizer often
 * cannot fetch those hosts reliably, so we render them unoptimized.
 */
export function CmsImage({ src, alt, ...props }: CmsImageProps) {
  return <Image src={src} alt={alt} unoptimized {...props} />;
}
