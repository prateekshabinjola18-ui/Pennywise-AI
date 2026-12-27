import { ArrowRight } from "lucide-react";
import Image from "next/image";

import { ButtonLink } from "@/components/landing/button-link";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      {/* One soft light behind the pig, so it sits in the scene. */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 size-[56rem] -translate-y-1/2 bg-[radial-gradient(closest-side,var(--color-pine),transparent)] max-lg:top-2/3 max-lg:-translate-x-1/2 lg:left-[42%]"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-6 px-5 pt-14 pb-40 sm:px-8 sm:pb-52 lg:grid-cols-[1fr_1.12fr] lg:gap-0 lg:pt-12 lg:pb-56">
        <div className="motion-safe:animate-in motion-safe:duration-700 motion-safe:fade-in motion-safe:slide-in-from-bottom-4">
          <h1 className="text-5xl leading-[1.02] font-semibold tracking-[-0.04em] text-balance sm:text-6xl xl:text-7xl">
            Take control of every rupee.
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-pretty text-sage">
            See what you spend, set limits that suit you, and spot habits before
            they get expensive.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="/signup" className="group">
              Get started
              <ArrowRight
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-0.5"
              />
            </ButtonLink>
            <ButtonLink href="#features" look="outline">
              Explore features
            </ButtonLink>
          </div>
          <p className="mt-6 max-w-sm text-sm text-balance text-sage">
            Early preview: you can create an account, but adding expenses
            isn&apos;t available yet.
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-xl lg:-mr-12 lg:max-w-none lg:w-[calc(100%+3rem)] motion-safe:animate-in motion-safe:duration-1000 motion-safe:fade-in">
          <Image
            src="/images/piggy-bank.webp"
            width={1191}
            height={1184}
            alt="A polished copper piggy bank with the word EXPENSE on its side, a rupee coin dropping into its slot, and a paper receipt behind it"
            preload
            fetchPriority="high"
            sizes="(min-width: 1152px) 640px, (min-width: 1024px) 55vw, (min-width: 640px) 576px, 100vw"
            className="h-auto w-full"
          />
          <Image
            src="/images/coin.webp"
            loading="eager"
            width={424}
            height={434}
            alt=""
            sizes="80px"
            className="absolute top-[7%] left-[13%] w-[11%] -rotate-12 motion-safe:animate-drift"
          />
          <Image
            src="/images/coin.webp"
            loading="eager"
            width={424}
            height={434}
            alt=""
            sizes="56px"
            className="absolute top-[1%] left-[36%] w-[7%] rotate-[24deg] motion-safe:animate-drift motion-safe:[animation-delay:-3s]"
          />
        </div>
      </div>
    </section>
  );
}
