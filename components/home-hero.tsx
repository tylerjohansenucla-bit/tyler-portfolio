"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useState } from "react";
import { HeroIntro } from "@/components/hero-intro";
import { useHomepageIntro } from "@/components/homepage-intro";

const heroTextClassName = "type-hero font-normal text-black";

const socialLinkClassName =
  "home-social-icon inline-flex size-11 shrink-0 items-center justify-center -mx-2.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black";

const HEADLINE = "Designing technology around human behavior.";
const UCLA_LINE = "I study Anthro and DH at UCLA";
const HERO_REVEAL_MS = 400;

export function HomeHero({ className }: { className: string }) {
  const {
    hasPlayedHomepageIntro,
    markHomepageIntroPlayed,
    scheduleMarkHomepageIntroPlayed,
    cancelScheduledHomepageIntroMark,
  } = useHomepageIntro();
  const [skip] = useState(hasPlayedHomepageIntro);
  const [visible, setVisible] = useState(skip);

  useLayoutEffect(() => {
    cancelScheduledHomepageIntroMark();
    return () => {
      scheduleMarkHomepageIntroPlayed();
    };
  }, [cancelScheduledHomepageIntroMark, scheduleMarkHomepageIntroPlayed]);

  useEffect(() => {
    if (skip) {
      markHomepageIntroPlayed();
      return;
    }

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduceMotion) {
      setVisible(true);
      markHomepageIntroPlayed();
      return;
    }

    let frameTwo = 0;
    const frameOne = window.requestAnimationFrame(() => {
      frameTwo = window.requestAnimationFrame(() => {
        setVisible(true);
      });
    });
    const doneId = window.setTimeout(() => {
      markHomepageIntroPlayed();
    }, HERO_REVEAL_MS);

    return () => {
      window.cancelAnimationFrame(frameOne);
      window.cancelAnimationFrame(frameTwo);
      window.clearTimeout(doneId);
    };
  }, [skip, markHomepageIntroPlayed]);

  const restClass = visible ? "hero-rest is-in" : "hero-rest";
  const sectionClassName = `${className} mt-16 md:mt-20 min-[1200px]:mt-24${skip ? " hero-intro-static" : ""}`;

  return (
    <section className={sectionClassName} aria-label="Introduction">
      <HeroIntro className={heroTextClassName} visible={visible} />

      <p
        className={`hero-reveal mt-[10px] ${heroTextClassName}${visible ? " is-in" : ""}`}
        style={{ ["--hero-delay" as string]: "50ms" }}
      >
        {HEADLINE}
      </p>

      <p
        className={`hero-reveal mt-[24px] ${heroTextClassName}${visible ? " is-in" : ""}`}
        style={{ ["--hero-delay" as string]: "100ms" }}
      >
        {UCLA_LINE}
      </p>

      <div className="mt-8 flex items-center gap-8 min-[768px]:mt-12 min-[1200px]:mt-[48px] min-[1200px]:gap-[56px]">
        <ul className={`${restClass} hero-socials flex items-center gap-5`}>
          <li>
            <a
              href="https://www.linkedin.com/in/tyler-johansen-95a915366"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Tyler Johansen on LinkedIn"
              className={socialLinkClassName}
            >
              <Image
                src="/images/Socials/linkedin.svg"
                alt=""
                width={25}
                height={25}
              />
            </a>
          </li>
          <li>
            <a
              href="https://www.instagram.com/titalo.johansen/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Tyler Johansen on Instagram"
              className={socialLinkClassName}
            >
              <Image
                src="/images/Socials/instagram.svg"
                alt=""
                width={25}
                height={25}
              />
            </a>
          </li>
          <li>
            <a
              href="mailto:tylerjohansenucla@gmail.com"
              aria-label="Email Tyler Johansen"
              className={socialLinkClassName}
            >
              <Image
                src="/images/Socials/send.svg"
                alt=""
                width={25}
                height={25}
              />
            </a>
          </li>
        </ul>
        <span className={`${restClass} hero-hand`}>
          <Image
            src="/images/pointing-hand.png"
            alt=""
            width={186}
            height={154}
            className="h-auto w-[72px] min-[768px]:w-[100px]"
          />
        </span>
      </div>
    </section>
  );
}
