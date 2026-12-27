import Image from "next/image";

import { ButtonLink } from "@/components/landing/button-link";

export function FinalCta() {
  return (
    <section
      aria-labelledby="cta-heading"
      className="overflow-hidden bg-pine text-white"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pt-24 sm:px-8 md:grid-cols-[1.25fr_1fr] md:gap-8 md:pt-16">
        <div className="md:pb-16">
          <h2
            id="cta-heading"
            className="max-w-2xl text-4xl font-semibold tracking-[-0.03em] text-balance sm:text-5xl lg:text-6xl"
          >
            Every rupee has a story. Start reading yours.
          </h2>
          <p className="mt-5 max-w-md text-lg text-pretty text-sage">
            Take a look around the early preview. There&apos;s nothing to sign
            up for.
          </p>
          <ButtonLink href="/dashboard" className="mt-9">
            Get started
          </ButtonLink>
        </div>
        {/* The negative margin lets the pig stand behind the footer's edge. */}
        <Image
          src="/images/piggy-bank-coins.webp"
          alt="The copper EXPENSE piggy bank with rupee coins falling towards it"
          width={862}
          height={842}
          sizes="(min-width: 1152px) 480px, (min-width: 768px) 42vw, 448px"
          className="mx-auto -mb-10 h-auto w-full max-w-md md:max-w-none"
        />
      </div>
    </section>
  );
}
