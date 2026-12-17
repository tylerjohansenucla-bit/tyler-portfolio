import { Inter } from "next/font/google";
import { HomeHero } from "@/components/home-hero";
import { ProjectCard } from "@/components/project-card";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SiteNav } from "@/components/site-nav";

const inter = Inter({
  subsets: ["latin"],
  weight: "400",
});

const interMedium = Inter({
  subsets: ["latin"],
  weight: "500",
});

export default function Home() {
  return (
    <div className="bg-white">
      <SiteNav active="Work" />
      <div className="page-shell pb-24">
        <main>
          <HomeHero className={inter.className} />

          <section aria-label="Selected work">
            <div className={`work-separator ${interMedium.className} text-[16px] font-medium leading-6`}>
              <span>Work</span>
            </div>

            <ScrollReveal>
              <ProjectCard
                href="/greencure"
                imageSrc="/images/greencure-homecover.png"
                imageAlt="GreenCure mobile app screens on two phones"
                imageWidth={1520}
                imageHeight={1268}
                title="GreenCure"
                subtitle="Taking the guesswork out of plant care."
                background="#D6F3A1"
                imageScale={0.8}
                preload
              />
            </ScrollReveal>

            <hr className="project-divider" />

            <ScrollReveal>
              <ProjectCard
                href="/complyai"
                imageSrc="/images/complyai-cover.png"
                imageAlt="ComplyAI gap analysis dashboard on a laptop"
                imageWidth={1520}
                imageHeight={1268}
                title="ComplyAI"
                subtitle="Designing a clearer path to AI compliance."
                background="#F6F5FC"
                imageScale={0.85}
              />
            </ScrollReveal>

            <hr className="project-divider" />

            {/* No LA Metro case study page exists yet, so this card is not linked. */}
            <ScrollReveal>
              <ProjectCard
                imageSrc="/images/la-metro-map.png"
                imageAlt="LA Metro light map: a wooden wall map with illuminated train lines"
                imageWidth={1024}
                imageHeight={1024}
                title="LA Metro Light Map"
                subtitle="Bringing LA trains to the wall."
                background="#F9EDC4"
                imageScale={344 / 760}
                status="in progress"
              />
            </ScrollReveal>
          </section>
        </main>
      </div>
    </div>
  );
}
