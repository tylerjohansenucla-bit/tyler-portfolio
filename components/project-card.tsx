import { Inter } from "next/font/google";
import Image from "next/image";
import Link from "next/link";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
});

type ProjectCardProps = {
  /** Omit when the case study page does not exist yet; renders without a link. */
  href?: string;
  imageSrc: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  title: string;
  subtitle: string;
  /** Cover background color (matches the image's own background). */
  background: string;
  /** Rendered image width as a fraction of the 760px cover; the image is centered both ways. */
  imageScale: number;
  preload?: boolean;
  /** Serve the file as-is so its embedded background matches `background` exactly. */
  unoptimized?: boolean;
  /** Optically recenters artwork that sits low in its image: upward shift as a fraction of the cover width. */
  imageShiftUp?: number;
};

export function ProjectCard({
  href,
  imageSrc,
  imageAlt,
  imageWidth,
  imageHeight,
  title,
  subtitle,
  background,
  imageScale,
  preload = false,
  unoptimized = false,
  imageShiftUp = 0,
}: ProjectCardProps) {
  const content = (
    <>
      <span
        className={`project-card-cover-frame${href ? " is-interactive" : ""}`}
        style={{ backgroundColor: background }}
      >
        <Image
          src={imageSrc}
          alt={imageAlt}
          width={imageWidth}
          height={imageHeight}
          preload={preload}
          unoptimized={unoptimized}
          sizes="(min-width: 1200px) 760px, 100vw"
          className="project-card-cover block h-auto max-w-none shrink-0"
          style={{
            width: `${imageScale * 100}%`,
            // In the centering flex row, a negative top margin of 2x moves the image up by x.
            marginTop: imageShiftUp ? `${-2 * imageShiftUp * 100}%` : undefined,
          }}
        />
        <span
          aria-hidden="true"
          className="project-card-overlay pointer-events-none absolute inset-0 bg-[rgba(0,0,0,0)]"
        />
      </span>
      <span className="mt-4 block text-left">
        <h2 className="text-[28px] font-medium leading-[34px] tracking-normal text-black">
          {title}
        </h2>
        <p className="mt-2 text-[16px] font-normal leading-[24px] tracking-normal text-[#979797]">
          {subtitle}
        </p>
      </span>
    </>
  );

  return (
    <article className={inter.className}>
      {href ? (
        <Link href={href} className="project-card-link group block cursor-pointer">
          {content}
        </Link>
      ) : (
        <div className="project-card-link block">{content}</div>
      )}
    </article>
  );
}
