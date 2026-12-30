import { Inter } from "next/font/google";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  CaseStudyNav,
  type CaseStudyNavItem,
} from "@/components/case-study-nav";
import { CaseStudySection } from "@/components/case-study-section";
import { CaseStudyVideo } from "@/components/case-study-video";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SiteNav } from "@/components/site-nav";

const inter = Inter({
  subsets: ["latin"],
});

const laMetroNavItems: readonly CaseStudyNavItem[] = [
  { id: "overview", label: "Overview" },
  { id: "inspiration", label: "Inspiration" },
  { id: "map-design", label: "Map Design" },
  { id: "topography", label: "Topography" },
  { id: "fabrication", label: "Fabrication" },
  { id: "assembly", label: "Assembly" },
  { id: "final-prototype", label: "Final Prototype" },
];

const bodyClassName =
  "mt-4 text-[16px] font-medium leading-[26.72px] text-[#777777]";
const captionClassName =
  "text-[14px] font-medium leading-[23.38px] text-[#818181]";
const metaValueClassName =
  "mt-1 text-[16px] font-medium leading-[26.72px] text-[#404040]";

const fullWidth = "(min-width: 1200px) 760px, 100vw";
const halfWidth = "(min-width: 1200px) 372px, (min-width: 600px) 50vw, 100vw";

export const metadata: Metadata = {
  title: "LA Metro Light Map — Tyler Johansen",
  description: "Making a Metro map worth stopping for",
};

export default function LaMetroPage() {
  return (
    <div id="top" className={`${inter.className} bg-white`}>
      <SiteNav active="Work" />

      <div className="page-shell relative pb-24">
        <CaseStudyNav items={laMetroNavItems} />

        <main>
          <p className={`mt-20 ${captionClassName}`}>
            <Link href="/">
              work
            </Link>
            {" < LA Metro Light Map"}
          </p>
          <h1 className="type-hero-case mt-3 font-medium text-black">
            Making a Metro map worth
            <br className="hidden md:block" /> stopping for
          </h1>

          <ScrollReveal>
            <div className="mt-8 flex aspect-[760/458] w-full items-center justify-center overflow-hidden rounded-[24px] bg-[#F9EDC4]">
              <Image
                src="/images/la-metro-map.png"
                alt="The finished light map: a layered wood map of Los Angeles with Metro lines lit in color"
                width={1024}
                height={1024}
                preload
                sizes="(min-width: 1200px) 376px, 50vw"
                className="h-auto w-[49.5%]"
              />
            </div>
          </ScrollReveal>

          <ScrollReveal delay={70}>
            <div className="mt-6 grid grid-cols-1 gap-6 min-[520px]:grid-cols-3">
              <div>
                <p className={`${captionClassName} m-0`}>Role</p>
                <p className={metaValueClassName}>
                  Project lead,
                  <br />
                  early design
                </p>
              </div>
              <div>
                <p className={`${captionClassName} m-0`}>Timeline</p>
                <p className={metaValueClassName}>
                  10 weeks,
                  <br />
                  Fall 2026
                </p>
              </div>
              <div>
                <p className={`${captionClassName} m-0`}>Team</p>
                <p className={metaValueClassName}>
                  10 students: design,
                  <br />
                  mechanical, CS
                </p>
              </div>
            </div>
          </ScrollReveal>

          <section id="overview" className="scroll-mt-24">
            <ScrollReveal>
              <p className="mt-6 text-[16px] font-medium leading-[26.72px] text-[#777777]">
                A light-up LA Metro map built from layered wood and LEDs. I led
                the team, with Michael Jay as mechanical lead, and did much of
                the early design. Here is how it came together.
              </p>
            </ScrollReveal>
          </section>

          <CaseStudySection
            id="inspiration"
            label="Inspiration"
            title="Starting on one Figma board"
            intro={
              <p className={bodyClassName}>
                I pulled together wood relief maps, terrain studies and Metro
                maps. Then I vouched for mixing stacked and engraved wood, noting
                that muted colors would let the lights stand out.
              </p>
            }
          >
            <ScrollReveal delay={80}>
              <div className="mt-6">
                <Photo
                  src="reference-board"
                  alt="Figma board of wood relief maps, terrain studies and Metro maps"
                  ratio="760 / 538"
                  sizes={fullWidth}
                  caption="Our reference board"
                />
              </div>
            </ScrollReveal>
          </CaseStudySection>

          <CaseStudySection
            id="map-design"
            label="Map Design"
            title="Deciding how much of LA to draw"
            intro={
              <p className={bodyClassName}>
                I put two starting points to the team on October 20.
              </p>
            }
          >
            <ScrollReveal delay={80}>
              <div className="mt-6 grid grid-cols-1 gap-4 min-[600px]:grid-cols-2">
                <Photo
                  src="option-a"
                  alt="LA Metro system map drawn over real geography"
                  ratio="372 / 336"
                  sizes={halfWidth}
                  caption="A. Metro’s full system map, real geography"
                />
                <Photo
                  src="option-b"
                  alt="LA Metro rail and busway diagram"
                  ratio="372 / 336"
                  sizes={halfWidth}
                  caption="B. Metro’s rail and busway diagram (chosen)"
                />
              </div>
            </ScrollReveal>
            <ScrollReveal delay={80}>
              <div className="mt-6 grid grid-cols-1 gap-4 min-[600px]:grid-cols-[318fr_426fr]">
                <Photo
                  src="oct-20-draft"
                  alt="Draft of colored Metro lines over a muted terrain map"
                  ratio="318 / 320"
                  sizes={halfWidth}
                  caption="Our October 20 draft"
                />
                <Photo
                  src="layered-concept"
                  alt="Layered map concept with flat terrain shapes and colored lines"
                  ratio="426 / 320"
                  sizes="(min-width: 1200px) 426px, (min-width: 600px) 56vw, 100vw"
                  caption="Layered concept, Kaylen Ho"
                />
              </div>
            </ScrollReveal>
            <ScrollReveal delay={80}>
              <div className="mt-6 grid grid-cols-1 gap-4 min-[600px]:grid-cols-2">
                <Photo
                  src="every-station"
                  alt="Map sketch with every station labelled"
                  ratio="1 / 1"
                  sizes={halfWidth}
                  caption="Every station (chosen)"
                />
                <Photo
                  src="key-stops"
                  alt="Map sketch showing only key stops and landmarks"
                  ratio="1 / 1"
                  sizes={halfWidth}
                  caption="Key stops and landmarks"
                />
              </div>
              <p className="mt-6 text-[16px] font-medium leading-[26.72px] text-[#777777]">
                Keeping every station lets riders find their own stop, at the
                cost of small labels.
              </p>
            </ScrollReveal>
          </CaseStudySection>

          <CaseStudySection
            id="topography"
            label="Topography"
            title="Giving Los Angeles some height"
            intro={
              <p className={bodyClassName}>
                3D-printed terrain or flat cut layers? We stacked wood around the
                edges and left the middle to the lines. I suggested the flat
                mountain reference and reviewed Kaylen’s layers.
              </p>
            }
          >
            <ScrollReveal delay={80}>
              <div className="mt-6 grid grid-cols-1 gap-4 min-[600px]:grid-cols-2">
                <Photo
                  src="elevation-model"
                  alt="3D elevation model of the Los Angeles area"
                  ratio="4 / 3"
                  sizes={halfWidth}
                  caption="Elevation model"
                />
                <Photo
                  src="built-layers"
                  alt="Stacked wood layers around the lit Metro lines"
                  ratio="4 / 3"
                  sizes={halfWidth}
                  caption="Built: layers of cut wood"
                />
              </div>
            </ScrollReveal>
          </CaseStudySection>

          <CaseStudySection
            id="fabrication"
            label="Fabrication"
            title="What the workshop changed"
          >
            <ScrollReveal delay={80}>
              <div className="mt-6 grid grid-cols-1 gap-4 min-[600px]:grid-cols-[272fr_472fr]">
                <Photo
                  src="first-frame"
                  alt="First 3D-printed frame in four colored pieces with LED strips laid on top"
                  ratio="272 / 354"
                  sizes={halfWidth}
                  caption="First printed frame"
                />
                <Photo
                  src="soldering"
                  alt="Close-up of wires soldered to the corner of an LED strip"
                  ratio="472 / 354"
                  sizes="(min-width: 1200px) 472px, (min-width: 600px) 64vw, 100vw"
                  caption="Corners were soldered"
                />
              </div>
            </ScrollReveal>
            <ScrollReveal delay={80}>
              <div className="mt-6">
                <Photo
                  src="test-cut"
                  alt="Laser-cut test piece of the map on the cutter bed"
                  ratio="760 / 651"
                  sizes={fullWidth}
                  caption="December 2 test cut"
                />
              </div>
            </ScrollReveal>
            <ScrollReveal delay={80}>
              <div className="mt-6 grid grid-cols-2 items-start gap-4 min-[700px]:grid-cols-[180px_180px_1fr]">
                <Photo
                  src="legend-before"
                  alt="Test cut legend listing lines A through G, including an F Line"
                  ratio="364 / 446"
                  sizes="180px"
                  caption="Test cut"
                />
                <Photo
                  src="legend-after"
                  alt="Final legend listing the A, B, C, D, E, K, G and J lines"
                  ratio="364 / 528"
                  sizes="180px"
                  caption="Final"
                />
                <div className="col-span-2 min-[700px]:col-span-1 min-[700px]:pl-2">
                  <h3 className="text-[20px] font-medium leading-[28px] text-black">
                    Check the object, not only the file
                  </h3>
                  <p className="mt-2 text-[16px] font-medium leading-[26.72px] text-[#777777]">
                    The test cut’s legend listed an F Line that doesn’t exist
                    and left out K and J. The final one is right.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </CaseStudySection>

          <CaseStudySection
            id="assembly"
            label="Assembly"
            title="Putting it together"
            intro={
              <p className={bodyClassName}>
                Teammates in mechanical engineering and CS built the electronics
                and code: an ESP32 driving eight LED strips.
              </p>
            }
          >
            <ScrollReveal delay={80}>
              <div className="mt-6 grid grid-cols-1 items-start gap-4 min-[600px]:grid-cols-[268fr_476fr]">
                <Photo
                  src="assembly"
                  alt="Team members assembling the map at a makerspace workbench"
                  ratio="268 / 357"
                  sizes={halfWidth}
                  caption="Assembling in the makerspace"
                />
                <Photo
                  src="lit-and-unlit"
                  alt="Lit green line beside unlit lines on the engraved wood"
                  ratio="476 / 357"
                  sizes="(min-width: 1200px) 476px, (min-width: 600px) 64vw, 100vw"
                  caption="Color comes from light: clear covers replaced colored acrylic we couldn’t all get."
                />
              </div>
            </ScrollReveal>
          </CaseStudySection>

          <CaseStudySection
            id="final-prototype"
            label="Final Prototype"
            title="A working map in ten weeks"
            intro={
              <p className={bodyClassName}>
                We showed it at Creative Labs Demo Day on December 3. The lights
                run a preset animation, not live train data.
              </p>
            }
          >
            <ScrollReveal delay={80}>
              <div className="mt-6 grid grid-cols-1 gap-4 min-[600px]:grid-cols-2">
                <figure>
                  <CaseStudyVideo
                    src="/videos/la-metro/lights.mp4"
                    label="The finished map with its Metro lines lighting up"
                    width={372}
                    height={437}
                    className="w-full rounded-[16px] md:rounded-[24px]"
                    backgroundClassName="bg-[#F5F5F5]"
                  />
                  <figcaption className={`mt-2 ${captionClassName}`}>
                    The lights in motion
                  </figcaption>
                </figure>
                <Photo
                  src="junction"
                  alt="Close-up of the lit downtown junction where the lines meet"
                  ratio="372 / 437"
                  sizes={halfWidth}
                  position="53% 50%"
                  caption="Downtown, where the lines meet"
                />
              </div>
              <p className="mt-6 text-[16px] font-medium leading-[26.72px] text-[#777777]">
                Next: test it with riders, including older adults and people with
                disabilities, then add the remaining lines and live data.
              </p>
            </ScrollReveal>
          </CaseStudySection>

          <p className="mt-20 text-center text-[20px] font-medium text-black min-[1200px]:mt-32">
            <a href="#top" className="back-to-top">
              <span className="text-link">Back to the top ↑</span>
            </a>
          </p>
        </main>
      </div>
    </div>
  );
}

function Photo({
  src,
  alt,
  ratio,
  sizes,
  caption,
  position,
}: {
  /** File name inside public/images/la-metro, without the .jpg */
  src: string;
  alt: string;
  ratio: string;
  sizes: string;
  caption: string;
  position?: string;
}) {
  return (
    <figure>
      <div
        className="relative w-full overflow-hidden rounded-[16px] md:rounded-[24px]"
        style={{ aspectRatio: ratio }}
      >
        <Image
          src={`/images/la-metro/${src}.jpg`}
          alt={alt}
          fill
          sizes={sizes}
          className="object-cover"
          style={{ objectPosition: position }}
        />
      </div>
      <figcaption className={`mt-2 ${captionClassName}`}>{caption}</figcaption>
    </figure>
  );
}
