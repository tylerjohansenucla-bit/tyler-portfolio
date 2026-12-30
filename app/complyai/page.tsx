import type { ReactNode } from "react";
import { Inter } from "next/font/google";
import type { Metadata } from "next";
import Link from "next/link";
import { CaseStudyImage } from "@/components/case-study-image";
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

const complyAiNavItems: readonly CaseStudyNavItem[] = [
  { id: "overview", label: "Overview" },
  { id: "problem", label: "Problem" },
  { id: "solution", label: "Solution" },
  { id: "research", label: "Research" },
  { id: "design-decisions", label: "Design Decisions" },
  { id: "final-design", label: "Final Design" },
  { id: "designing-with-ai", label: "Designing with AI" },
  { id: "reflection", label: "Reflection" },
];

const bodyClassName =
  "mt-4 text-[16px] font-medium leading-[26.72px] text-[#777777]";
const captionClassName =
  "text-[14px] font-medium leading-[23.38px] text-[#818181]";
const subheadingClassName =
  "text-[14px] font-medium leading-[23.38px] text-black";
const metaValueClassName =
  "mt-1 text-[16px] font-medium leading-[26.72px] text-[#404040]";

export const metadata: Metadata = {
  title: "ComplyAI — Tyler Johansen",
  description: "Simplifying AI compliance for small businesses",
};

export default function ComplyAiPage() {
  return (
    <div id="top" className={`${inter.className} bg-white`}>
      <SiteNav active="Work" />

      <div className="page-shell relative pb-24">
        <CaseStudyNav items={complyAiNavItems} />

        <main>
          <p className={`mt-20 ${captionClassName}`}>
            <Link href="/">
              work
            </Link>
            {" < ComplyAI"}
          </p>
          <h1 className="type-hero-case mt-3 font-medium text-black">
            Designing a clearer path to AI compliance
          </h1>

          <ScrollReveal>
            <CaseStudyImage
              label="ComplyAI hero — gap analysis screen on a laptop"
              src="/images/complyai/redesign/hero-laptop.png"
              alt="ComplyAI gap analysis screen shown on a laptop"
              width={1520}
              height={960}
              sizes="(min-width: 1200px) 760px, 100vw"
              preload
              unoptimized
              roundedClassName="rounded-[10px]"
              className="mt-8 w-full"
            />
          </ScrollReveal>

          <ScrollReveal delay={70}>
            <div className="mt-10 grid w-full grid-cols-1 gap-6 min-[520px]:grid-cols-2 min-[900px]:grid-cols-4 min-[1200px]:gap-x-8">
              <div>
                <p className={`${captionClassName} m-0`}>Role</p>
                <p className={metaValueClassName}>Product Designer</p>
              </div>
              <div>
                <p className={`${captionClassName} m-0`}>Timeline</p>
                <p className={metaValueClassName}>
                  April - June 2026
                  <br />
                  Redesign Dec 2026
                </p>
              </div>
              <div>
                <p className={`${captionClassName} m-0`}>Collaborators</p>
                <p className={metaValueClassName}>
                  3 Designers
                  <br />
                  1 PM
                </p>
              </div>
              <div>
                <p className={`${captionClassName} m-0`}>Tools</p>
                <p className={metaValueClassName}>
                  Figma
                  <br />
                  Claude
                </p>
              </div>
            </div>
          </ScrollReveal>

          <CaseStudySection
            id="overview"
            label="Overview"
            title="Making compliance risk easier to understand"
            intro={
              <p className={bodyClassName}>
                ComplyAI helps small and mid-sized businesses identify AI
                compliance gaps and prioritize what to fix. I designed its gap
                analysis dashboard during my internship, then redesigned it and
                extended it into a three-screen flow.
              </p>
            }
          />

          <CaseStudySection
            id="problem"
            label="The Problem"
            title="Small teams struggled to turn AI regulation into clear next steps"
            intro={
              <p className={bodyClassName}>
                As AI regulations expand, smaller teams without dedicated
                compliance expertise can struggle to translate legal requirements
                into clear and actionable priorities.
              </p>
            }
          >
            <div className="mt-12 grid grid-cols-1 items-start gap-8 md:grid-cols-2 md:gap-4">
              <ScrollReveal delay={70}>
                <figure>
                  <CaseStudyImage
                    label="European Commission AI guidelines"
                    src="/images/complyai/problem-eu-guidelines.png"
                    alt="European Commission guidelines for providers of general-purpose AI models"
                    width={738}
                    height={492}
                    sizes="(min-width: 768px) 372px, 100vw"
                    roundedClassName="rounded-[10px]"
                    className="w-full"
                  />
                  <figcaption>
                    <p className={`mt-3 ${subheadingClassName}`}>
                      European Commission
                    </p>
                    <p className={`mt-1 ${captionClassName}`}>
                      Official guidance was created to clarify whether AI Act
                      obligations apply and what organizations are expected to
                      do.
                    </p>
                  </figcaption>
                </figure>
              </ScrollReveal>

              <ScrollReveal delay={140}>
                <figure>
                  <CaseStudyImage
                    label="Reddit thread on the EU AI Act"
                    src="/images/complyai/problem-reddit.png"
                    alt="Reddit post in r/Entrepreneurs asking how small tech companies should approach the EU AI Act"
                    width={756}
                    height={492}
                    sizes="(min-width: 768px) 372px, 100vw"
                    roundedClassName="rounded-[10px]"
                    className="w-full"
                  />
                  <figcaption>
                    <p className={`mt-3 ${subheadingClassName}`}>
                      r/Entrepreneurs
                    </p>
                    <p className={`mt-1 ${captionClassName}`}>
                      Smaller teams were openly struggling with scope,
                      classification, and what compliance actually required of
                      them.
                    </p>
                  </figcaption>
                </figure>
              </ScrollReveal>
            </div>

            <ScrollReveal delay={210}>
              <Callout>
                The problem wasn’t access to regulation. It was knowing what
                applied and what to do next.
              </Callout>
            </ScrollReveal>
          </CaseStudySection>

          <CaseStudySection
            id="solution"
            label="Solution preview"
            title="Turning compliance risk into a clearer hierarchy"
            intro={
              <p className={bodyClassName}>
                I redesigned the dashboard and connected it to the screens around
                it, so a team can see why their system is high-risk, what to fix,
                and how to fix it.
              </p>
            }
          >
            <ScrollReveal delay={80}>
              <div className="mt-12 grid grid-cols-1 gap-4 rounded-[10px] bg-[#F3F2F6] p-4 md:grid-cols-2 md:p-6">
                <FlowScreen
                  title="1 · Why it’s high-risk"
                  src="/images/complyai/redesign/screen-risk-result.png"
                  alt="Screen explaining why the system is high-risk, one reason per row"
                  width={696}
                  height={564}
                />
                <FlowScreen
                  title="2 · What to fix"
                  src="/images/complyai/redesign/screen-gap-analysis.png"
                  alt="Gap analysis screen with requirements met, risk level, deadline and three gaps to fix"
                  width={696}
                  height={564}
                />
                <FlowScreen
                  title="3 · Fix it in the workspace"
                  src="/images/complyai/redesign/screen-workspace.png"
                  alt="Workspace screen with the task list, target date, proof upload and steps to fix one gap"
                  width={1424}
                  height={1068}
                  className="md:col-span-2"
                />
              </div>
            </ScrollReveal>
          </CaseStudySection>

          <CaseStudySection
            id="research"
            label="Research"
            title="Finding where compliance breaks down"
            intro={
              <p className={bodyClassName}>
                With limited access to clients involved with compliance, we began
                with desk research across multiple startup and compliance
                communities, then mapped our riskiest assumptions around trust
                and applicability. The redesign answers all three questions below
                on screen.
              </p>
            }
          >
            <div className="mt-12 grid grid-cols-1 gap-3 md:grid-cols-3">
              <ScrollReveal delay={70} className="h-full">
                <ResearchCard
                  quote="Does this apply to us?"
                  title="Applicability came first"
                  body="Teams often struggled to understand whether their use of AI created regulatory obligations in the first place."
                  implication="Show why it applies, one reason at a time."
                />
              </ScrollReveal>
              <ScrollReveal delay={140} className="h-full">
                <ResearchCard
                  quote="What do we do next?"
                  title="Information wasn’t action"
                  body="The bigger challenge was turning regulation into something a team could actually respond to."
                  implication="Rank the gaps and show the steps in place."
                />
              </ScrollReveal>
              <ScrollReveal delay={210} className="h-full">
                <ResearchCard
                  quote="Can I trust this?"
                  title="AI needed evidence"
                  body="Automated compliance guidance was harder to trust when the reasoning behind it wasn’t visible."
                  implication="Link each finding to its legal article."
                />
              </ScrollReveal>
            </div>
          </CaseStudySection>

          <CaseStudySection
            id="design-decisions"
            label="Design Decision #1"
            title="Reducing a dashboard of messy metrics into a readable compliance snapshot"
            intro={
              <p className={bodyClassName}>
                A team’s main question is simple: how healthy is this system, and
                what do I fix first? It took three rounds to get the screen to
                answer it.
              </p>
            }
          >
            <ScrollReveal delay={80}>
              <DesignStep
                eyebrow="Step 1 · Early concept"
                title="Every signal got its own box"
                src="/images/complyai/redesign/step-1-early-concept.png"
                alt="Wireframe with five score boxes and four summary boxes stacked above the compliance gaps"
                height={1060}
                notes={[
                  {
                    type: "cross",
                    text: "Five scores compete, and none says how the system is doing",
                  },
                  {
                    type: "cross",
                    text: "Jurisdictions and laws name the same three places",
                  },
                  {
                    type: "cross",
                    text: "Gaps sit under nine boxes, with no next step",
                  },
                ]}
                className="mt-12"
              />
            </ScrollReveal>

            <ScrollReveal>
              <StepTransition>
                So I merged the scores into one, grouped the laws beside it and
                gave every finding a task.
              </StepTransition>
            </ScrollReveal>

            <ScrollReveal>
              <DesignStep
                eyebrow="Step 2 · Original design"
                title="One card answers “how healthy is it?”"
                src="/images/complyai/redesign/step-2-original.png"
                alt="Original dashboard with one overall score card, a classification card and findings that each end with a task"
                height={1090}
                notes={[
                  {
                    type: "check",
                    text: "Score and severity count live in one card",
                  },
                  { type: "check", text: "Every finding ends with a task" },
                  {
                    type: "cross",
                    text: "The third finding falls below the first screen",
                  },
                ]}
                className="mt-16 md:mt-24"
              />
            </ScrollReveal>

            <ScrollReveal>
              <StepTransition>
                So I cut each finding to one line, moved detail into drop-downs
                and put four key answers up top.
              </StepTransition>
            </ScrollReveal>

            <ScrollReveal>
              <DesignStep
                eyebrow="Step 3 · Redesign"
                title="Four answers up top, one line per gap"
                src="/images/complyai/redesign/step-3-redesign.png"
                alt="Redesigned gap analysis with a row of four key answers, three one-line gaps and the requirements already met"
                height={1464}
                notes={[
                  {
                    type: "check",
                    text: "Requirements, risk, deadline and local laws in one row",
                  },
                  {
                    type: "check",
                    text: "Open a gap for the reason, steps and status",
                  },
                  {
                    type: "check",
                    text: "Closed, all three gaps fit on the first screen",
                  },
                ]}
                className="mt-16 md:mt-24"
              />
            </ScrollReveal>
          </CaseStudySection>

          <CaseStudySection
            id="diagnoses-to-next-steps"
            label="Design Decision #2"
            title="Turning diagnoses into next steps"
            intro={
              <p className={bodyClassName}>
                This decision answers the problem at the top of the page. Small
                teams often have no compliance lead, so a list of gaps only tells
                them they’re behind. If a finding doesn’t say what to change and
                by when, the work stalls. Every gap had to read like a task
                someone could start that day.
              </p>
            }
          >
            <ScrollReveal delay={70}>
              <figure className="mt-10">
                <CaseStudyImage
                  label="Finding card before a recommended task"
                  src="/images/complyai/decision-2-before.png"
                  alt="Compliance finding card that describes a missing human-in-the-loop interface without a next step"
                  width={1520}
                  height={275}
                  sizes="(min-width: 1200px) 760px, 100vw"
                  roundedClassName="rounded-[10px]"
                  className="w-full"
                />
                <figcaption className={`mt-3 ${captionClassName}`}>
                  Before - The issue is visible, but the next step is still left
                  to the user.
                </figcaption>
              </figure>
            </ScrollReveal>
            <ScrollReveal delay={140}>
              <figure className="mt-8">
                <CaseStudyImage
                  label="Finding card with a single task line"
                  src="/images/complyai/redesign/finding-first-try.png"
                  alt="Finding card about log retention that ends with one task line"
                  width={1520}
                  height={358}
                  sizes="(min-width: 1200px) 760px, 100vw"
                  unoptimized
                  className="w-full"
                />
                <figcaption className={`mt-3 ${captionClassName}`}>
                  First try - One task line says what to change, but not the steps
                  or when it’s done.
                </figcaption>
              </figure>
            </ScrollReveal>
            <ScrollReveal delay={70}>
              <figure className="mt-8">
                <CaseStudyImage
                  label="Opened gap with steps to fix it"
                  src="/images/complyai/redesign/finding-after.png"
                  alt="Opened gap showing what is wrong, a three-step checklist, a status menu and a link to the workspace"
                  width={1520}
                  height={376}
                  sizes="(min-width: 1200px) 760px, 100vw"
                  unoptimized
                  className="w-full"
                />
                <figcaption className={`mt-3 ${captionClassName}`}>
                  After - The gap opens on demand with what’s wrong, the steps to
                  fix it and where to do them.
                </figcaption>
              </figure>
              <CritiqueList
                className="mt-4"
                items={[
                  {
                    type: "check",
                    text: "Plain words first, with the article one click away",
                  },
                  {
                    type: "check",
                    text: "The fix is broken into three steps you can check off",
                  },
                  {
                    type: "check",
                    text: "Track progress or jump into the workspace",
                  },
                ]}
              />
            </ScrollReveal>
            <ScrollReveal>
              <Callout>
                The test I’d hold it to: someone with no legal background reads
                one gap and knows what to do first.
              </Callout>
            </ScrollReveal>
          </CaseStudySection>

          <CaseStudySection
            id="final-design"
            label="Final Design"
            title="A clearer view of AI compliance risk"
          >
            <ScrollReveal delay={80}>
              <CaseStudyVideo
                src="/videos/complyai/complyai-flow-demo.mp4"
                label="Walkthrough of the three ComplyAI screens: why the system is high-risk, what to fix and how to fix it"
                width={1520}
                height={988}
                className="mt-12 w-full rounded-[14px] border border-[#DBDBDB]"
                backgroundClassName="bg-white"
              />
            </ScrollReveal>
          </CaseStudySection>

          <CaseStudySection
            id="designing-with-ai"
            label="Designing with AI"
            title="Designing faster with AI"
            intro={
              <p className={bodyClassName}>
                I used Claude at each stage: turning research into layout
                directions, comparing versions side by side, and building the
                screens and interactions. I set the direction, cut what felt
                cluttered, and redesigned the three screens myself before a final
                consistency pass.
              </p>
            }
          >
            <ScrollReveal delay={80}>
              <figure className="mt-12">
                <div className="grid grid-cols-2 gap-3 rounded-[10px] bg-[#F3F2F6] p-3">
                  <CaseStudyImage
                    label="My redesign draft"
                    src="/images/complyai/redesign/ai-draft.png"
                    alt="My draft of the redesigned gap analysis screen"
                    width={724}
                    height={584}
                    sizes="(min-width: 1200px) 362px, 50vw"
                    unoptimized
                    className="w-full"
                  />
                  <CaseStudyImage
                    label="After the AI consistency pass"
                    src="/images/complyai/redesign/ai-after.png"
                    alt="The same gap analysis screen after the AI consistency pass, with even type, grays and spacing"
                    width={724}
                    height={584}
                    sizes="(min-width: 1200px) 362px, 50vw"
                    unoptimized
                    className="w-full"
                  />
                </div>
                <div className="mt-3 grid grid-cols-2 gap-3 px-3">
                  <figcaption className={captionClassName}>
                    A) My redesign draft
                  </figcaption>
                  <figcaption className={captionClassName}>
                    B) After the AI consistency pass
                  </figcaption>
                </div>
              </figure>
            </ScrollReveal>
            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
              <ScrollReveal delay={70} className="h-full">
                <div className="h-full rounded-[12px] border border-[#E5E5E5] px-5 py-5">
                  <p className={captionClassName}>Where AI Helped</p>
                  <p className="mt-2 text-[16px] font-medium leading-[26.72px] text-black">
                    Building directions to compare and catching uneven type, grays
                    and spacing across the screens
                  </p>
                </div>
              </ScrollReveal>
              <ScrollReveal delay={140} className="h-full">
                <div className="h-full rounded-[12px] border border-[#E5E5E5] px-5 py-5">
                  <p className={captionClassName}>Where my judgment mattered</p>
                  <p className="mt-2 text-[16px] font-medium leading-[26.72px] text-black">
                    I chose the top navigation, decided what could hide in a
                    drop-down, and saved strong color for severity
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </CaseStudySection>

          <CaseStudySection
            id="reflection"
            label="Reflection"
            title="What I learned beyond the interface"
          >
            <ScrollReveal delay={80}>
              <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-x-12 md:gap-y-12">
                <div>
                  <h3 className="type-heading-md font-medium leading-[32px] text-black">
                    Designing through ambiguity
                  </h3>
                  <p className={bodyClassName}>
                    Feedback and direction weren’t always consistent, so I had to
                    get more comfortable making decisions without having every
                    question answered first. I learned to document my reasoning
                    and keep the work moving instead of waiting for perfect
                    alignment.
                  </p>
                </div>
                <div>
                  <h3 className="type-heading-md font-medium leading-[32px] text-black">
                    Taking ownership
                  </h3>
                  <p className={bodyClassName}>
                    My contribution went past the interface itself. I helped
                    clarify open questions, coordinate with teammates, and keep
                    design decisions connected to the broader product goals as the
                    project evolved.
                  </p>
                </div>
                <div>
                  <h3 className="type-heading-md font-medium leading-[32px] text-black">
                    Not every direction ships
                  </h3>
                  <p className={bodyClassName}>
                    The dashboard I designed during the internship wasn’t the
                    direction used in the final product. That was frustrating, but
                    it taught me to separate the value of the process from whether
                    a solution ships.
                  </p>
                </div>
                <div>
                  <h3 className="type-heading-md font-medium leading-[32px] text-black">
                    What I’d do next time
                  </h3>
                  <p className={bodyClassName}>
                    With more time, I’d test the new flow with compliance
                    practitioners to see whether the guidance feels credible
                    enough to act on.
                  </p>
                </div>
              </div>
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

function Callout({ children }: { children: ReactNode }) {
  return (
    <div className="mt-10 flex items-start gap-4 rounded-[16px] bg-[#F5F5F5] px-4 py-4 md:px-6 md:py-5">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/icons/lightbulb-symbol.svg"
        alt=""
        width={17}
        height={20}
        className="mt-0.5 shrink-0"
        aria-hidden="true"
      />
      <p className={subheadingClassName}>
        {children}
      </p>
    </div>
  );
}

function ResearchCard({
  quote,
  title,
  body,
  implication,
}: {
  quote: string;
  title: string;
  body: string;
  implication: string;
}) {
  return (
    <div className="flex h-full flex-col rounded-[12px] border border-[#E5E5E5] px-4 py-4">
      <p className="text-[14px] font-medium leading-[23.38px] text-[#2563EB]">
        “{quote}”
      </p>
      <h3 className={`mt-2 ${subheadingClassName}`}>{title}</h3>
      <p className={`mt-2 ${captionClassName}`}>{body}</p>
      <div className="mt-4 border-t border-[#E5E5E5] pt-3">
        <p className={subheadingClassName}>Design implication →</p>
        <p className={`mt-1 ${captionClassName}`}>{implication}</p>
      </div>
    </div>
  );
}

type Note = { type: "check" | "cross"; text: string };

function CritiqueList({
  items,
  className = "",
}: {
  items: Note[];
  className?: string;
}) {
  return (
    <ul className={`space-y-1 ${captionClassName} ${className}`}>
      {items.map((item) => (
        <li key={item.text} className="flex items-start gap-2">
          <span className="mt-[3px] shrink-0">
            {item.type === "check" ? <CheckIcon /> : <CrossIcon />}
          </span>
          <span>{item.text}</span>
        </li>
      ))}
    </ul>
  );
}


function CheckIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3 7.2 5.6 10 11 4"
        stroke="#22C55E"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CrossIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 4 10 10M10 4 4 10"
        stroke="#EF4444"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function FlowScreen({
  title,
  src,
  alt,
  width,
  height,
  className = "",
}: {
  title: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
}) {
  return (
    <figure className={className}>
      <figcaption className={`mb-2 ${captionClassName}`}>{title}</figcaption>
      <CaseStudyImage
        label={title}
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes="(min-width: 768px) 712px, 100vw"
        unoptimized
        roundedClassName="rounded-[8px]"
        className="w-full bg-white"
      />
    </figure>
  );
}

function DesignStep({
  eyebrow,
  title,
  src,
  alt,
  height,
  notes,
  className,
}: {
  eyebrow: string;
  title: string;
  src: string;
  alt: string;
  height: number;
  notes: Note[];
  className: string;
}) {
  return (
    <figure className={className}>
      <p className={captionClassName}>{eyebrow}</p>
      <h3 className="mt-1 text-[20px] font-medium leading-[30px] text-black">
        {title}
      </h3>
      <CaseStudyImage
        label={title}
        src={src}
        alt={alt}
        width={1520}
        height={height}
        sizes="(min-width: 1200px) 760px, 100vw"
        unoptimized
        className="mt-4 w-full"
      />
      <figcaption>
        <CritiqueList className="mt-4" items={notes} />
      </figcaption>
    </figure>
  );
}

function StepTransition({ children }: { children: ReactNode }) {
  return (
    <div className="mt-8 flex items-start gap-3 rounded-[10px] border border-[#E5E5E5] px-4 py-3">
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="mt-[3px] shrink-0 text-black"
      >
        <path d="M12 5v14M19 12l-7 7-7-7" />
      </svg>
      <p className={subheadingClassName}>{children}</p>
    </div>
  );
}
