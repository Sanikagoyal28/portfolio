import Image from "next/image";
import type { ProjectImage } from "@/data/types";
import { assetPath } from "@/lib/assetPath";

/**
 * A project screenshot in a light frame, linking to the project.
 * Every screenshot uses the same 16:9 frame so the projects line up;
 * `image.position` picks which part of a wider image stays visible, and
 * `image.zoom` enlarges it from that point (e.g. to crop out an edge).
 * Images are unoptimized (static export), so local paths need the basePath prefix.
 */
export default function ProjectShot({ image, href, name }: { image: ProjectImage; href?: string; name: string }) {
  const frame =
    "shot relative block aspect-video w-full overflow-hidden rounded-[14px] border border-line bg-surface-2 shadow-[0_24px_50px_-28px_rgba(0,0,0,0.45)]";

  const zoom = image.zoom ?? 1;
  const position = image.position ?? "center top";
  const picture = (
    <span
      className="absolute inset-0 block"
      style={zoom !== 1 ? { transform: `scale(${zoom})`, transformOrigin: position } : undefined}
    >
      <Image
        src={assetPath(image.src)}
        alt={image.alt}
        fill
        sizes="(min-width: 1024px) 560px, 100vw"
        className="object-cover"
        style={{ objectPosition: position }}
      />
    </span>
  );

  if (!href) return <div className={frame}>{picture}</div>;
  return (
    <a href={href} target="_blank" rel="noopener" aria-label={`Open ${name}`} className={frame}>
      {picture}
    </a>
  );
}
