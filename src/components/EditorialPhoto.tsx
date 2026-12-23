import Image from "next/image";
import type { ArticleImage } from "@/lib/wellness-content";

interface EditorialPhotoProps {
  image: ArticleImage;
  className: string;
  sizes: string;
  priority?: boolean;
  linkCredit?: boolean;
}

export function EditorialPhoto({
  image,
  className,
  sizes,
  priority = false,
  linkCredit = true,
}: EditorialPhotoProps) {
  const credit = `Photo by ${image.photographer} / Unsplash`;

  return (
    <figure className={`relative isolate overflow-hidden ${className}`}>
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        priority={priority}
        unoptimized
        className="object-cover"
      />
      <figcaption className="absolute inset-x-0 bottom-0 flex justify-end bg-gradient-to-t from-black/65 to-transparent px-3 pb-2.5 pt-8 text-[10px] font-medium text-white sm:px-4">
        {linkCredit ? (
          <a
            href={image.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${credit}; view the original on Unsplash`}
            className="underline decoration-white/50 underline-offset-2 hover:decoration-white"
          >
            {credit}
          </a>
        ) : (
          <span>{credit}</span>
        )}
      </figcaption>
    </figure>
  );
}
