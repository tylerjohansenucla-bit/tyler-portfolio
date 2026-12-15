import { Inter } from "next/font/google";
import type { Metadata } from "next";
import Image from "next/image";
import { ArtworkGallery } from "@/components/artwork-gallery";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SiteNav } from "@/components/site-nav";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "About — Tyler Johansen",
  description:
    "I draw people, study people, and design for them. Anthropology + Digital Humanities @ UCLA.",
};

const experiences = [
  {
    logoSrc: "/images/about/pma-logo.svg",
    logoAlt: "PM Accelerator",
    company: "PM Accelerator",
    role: "AI UX Design Internship",
    date: "April - June 2026",
  },
  {
    logoSrc: "/images/about/complication-logo.svg",
    logoAlt: "Complication",
    company: "Complication",
    role: "Product Design Internship",
    date: "Current",
  },
] as const;

const outdoorPhotos = [
  {
    src: "/images/about/outdoors-beach.jpeg",
    alt: "Tyler crouching on a beach facing a sea lion",
    location: "Garrapata",
  },
  {
    src: "/images/about/tyler-dog.png",
    alt: "Tyler crouching beside a white dog",
    location: "Hvar",
  },
  {
    src: "/images/about/tyler-cave.png",
    alt: "Tyler walking between tall rock walls",
    location: "Joshua Tree",
  },
  {
    src: "/images/about/outdoors-sailing.jpeg",
    alt: "Tyler smiling while driving a boat on the water",
    location: "Dubrovnik",
  },
] as const;

const artworks = [
  {
    src: "/images/about/pencil-portrait2.png",
    alt: "Pencil portrait of a woman with glasses, mouth open",
    width: 514,
    height: 730,
  },
  {
    src: "/images/about/pencil-portrait1.png",
    alt: "Pencil portrait of a man wearing a cowboy hat",
    width: 514,
    height: 714,
  },
  {
    src: "/images/about/pencil-portrait3.png",
    alt: "Pencil portrait of a person with shoulder-length hair",
    width: 514,
    height: 756,
  },
  {
    src: "/images/about/painting-tyler.png",
    alt: "Painted portrait of a woman with red hair and a teal shirt",
    width: 514,
    height: 666,
  },
] as const;

const dividerClassName = "about-divider";

export default function AboutPage() {
  return (
    <div className="bg-white">
      <SiteNav active="About" />
      <div className="page-shell pb-24">

        <main className={inter.className}>
          <section
            className="mt-[106px] flex flex-col gap-10 min-[768px]:flex-row min-[768px]:items-start min-[768px]:justify-between min-[768px]:gap-8"
            aria-label="Introduction"
          >
            <ScrollReveal className="min-w-0 max-w-[472px]">
              <h1 className="text-[32px] font-medium leading-[1.25] tracking-normal text-black">
                Understanding
                <br />
                people, then
                <br />
                designing for them.
              </h1>
              <p className="mt-[28px] text-[20px] font-normal leading-[1.5] tracking-normal text-[#7B7B7B]">
                Why Anthropology? Well, my curiosity about human behavior led me
                to product design, where I found an opportunity to turn my
                understanding of people into meaningful experiences through
                technology.
              </p>
              <p className="mt-4 text-[20px] font-normal leading-[1.5] tracking-normal text-[#7B7B7B]">
                I gravitate toward design that makes everyday moments feel a
                little more thoughtful, focusing on the small stuff people
                interact with on repeat. The goal isn’t just making a product
                work, but ensuring people enjoy their experience.
              </p>
            </ScrollReveal>

            <ScrollReveal
              delay={70}
              className="about-portrait shrink-0 self-end min-[768px]:self-auto"
            >
              <Image
                src="/images/about/main-tyler-image.jpeg"
                alt="Tyler standing with arms outstretched in front of the Santa Monica pier sign"
                fill
                sizes="225px"
                preload
                className="object-cover object-center"
              />
            </ScrollReveal>
          </section>

          <hr className={dividerClassName} />

          <section aria-label="Education">
            <ScrollReveal>
              <p className="text-[24px] font-medium leading-[1.4] tracking-normal text-black">
                B.A. Anthropology / Digital Humanities Minor at UCLA
              </p>
            </ScrollReveal>
          </section>

          <hr className={dividerClassName} />

          <section aria-label="Experience">
            <ul className="flex flex-col gap-8 min-[768px]:flex-row min-[768px]:gap-16">
              {experiences.map((experience, index) => (
                <ScrollReveal
                  as="li"
                  key={experience.company}
                  delay={index * 70}
                  className="min-w-0"
                >
                  <div className="flex items-center gap-3">
                    <Image
                      src={experience.logoSrc}
                      alt={experience.logoAlt}
                      width={40}
                      height={40}
                      className="h-10 w-10 shrink-0"
                    />
                    <p className="text-[20px] font-medium leading-[1.3] text-black">
                      {experience.company}
                    </p>
                  </div>
                  <p className="mt-4 text-[16px] font-medium leading-[1.4] text-black">
                    {experience.role}
                  </p>
                  <p className="mt-3 text-[16px] font-medium leading-[1.4] text-[#7B7B7B]">
                    {experience.date}
                  </p>
                </ScrollReveal>
              ))}
            </ul>
          </section>

          <hr className={dividerClassName} />

          <section aria-label="Outside of design">
            <ScrollReveal>
              <h2 className="text-[24px] font-medium leading-[1.4] tracking-normal text-black">
                Outside of design I’m adventuring outdoors!
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={70} className="about-outdoors mt-[35px]">
              {outdoorPhotos.map((photo) => (
                <figure
                  key={photo.src}
                  className="about-outdoors-item"
                  tabIndex={0}
                  aria-label={`${photo.alt}, ${photo.location}`}
                >
                  <span aria-hidden="true" className="about-polaroid-frame" />
                  <div className="about-outdoors-image">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(min-width: 768px) 174px, 45vw"
                      className="object-cover object-center"
                    />
                  </div>
                  <figcaption className="about-polaroid-caption">
                    {photo.location}
                  </figcaption>
                </figure>
              ))}
            </ScrollReveal>
          </section>

          <hr className={dividerClassName} />

          <p className="text-center text-[20px] font-medium leading-[1.4] text-black">
            Artwork ↓
          </p>

          <section className="mt-[66px]" aria-label="Artwork">
            <ScrollReveal>
              <ArtworkGallery items={artworks} />
            </ScrollReveal>
          </section>
        </main>
      </div>
    </div>
  );
}
