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
  /** Optional status label shown on the right of the title row. */
  status?: string;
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
  status,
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
          sizes="(min-width: 1200px) 760px, 100vw"
          className="project-card-cover block h-auto max-w-none shrink-0"
          style={{ width: `${imageScale * 100}%` }}
        />
        <span
          aria-hidden="true"
          className="project-card-overlay pointer-events-none absolute inset-0 bg-[rgba(0,0,0,0)]"
        />
      </span>
      <span className="mt-4 block text-left">
        <span className="flex flex-wrap items-start justify-between gap-x-4">
          <h2 className="min-w-0 text-[28px] font-medium leading-[34px] tracking-normal text-black">
            {title}
          </h2>
          {status ? (
            <span className="flex h-[34px] shrink-0 items-start text-[28px] font-medium leading-[34px] tracking-normal text-black">
              <span>{status}</span>
              {/* Icon top sits 19px below the cover (row starts 16px below it). */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/icons/construction-fence.png"
                alt=""
                width={32}
                height={32}
                className="ml-2 mt-[3px] block h-8 w-8 max-w-none"
              />
            </span>
          ) : null}
        </span>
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
