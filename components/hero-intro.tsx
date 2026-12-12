"use client";

import Image from "next/image";

const LINE_ONE = "Hello,";
const LINE_TWO = "I’m Tyler Johansen";

const nameRowClassName =
  "inline-flex max-w-full flex-wrap items-center gap-1.5 min-[768px]:gap-3";

function Glasses({ visible }: { visible: boolean }) {
  return (
    <Image
      src="/images/glasses.png"
      alt=""
      width={160}
      height={80}
      preload
      className={`hero-glasses h-auto origin-center${visible ? " is-in" : ""}`}
    />
  );
}

export function HeroIntro({
  className,
  visible = false,
}: {
  className: string;
  visible?: boolean;
}) {
  return (
    <h1 className={className}>
      <span className="sr-only">
        {LINE_ONE} {LINE_TWO}
      </span>
      <span
        aria-hidden="true"
        className={`hero-reveal${visible ? " is-in" : ""}`}
        style={{ ["--hero-delay" as string]: "0ms" }}
      >
        {LINE_ONE}
        <br />
        <span className={nameRowClassName}>
          {LINE_TWO}
          <Glasses visible={visible} />
        </span>
      </span>
    </h1>
  );
}
