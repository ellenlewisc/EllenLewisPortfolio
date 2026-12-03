"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { startCurtain } from "./curtain";
import { LeafShadow, WallPlant } from "./wallDecor";
import Laptop from "./laptop";
import { socialLinks } from "./socialLinks";

gsap.registerPlugin(useGSAP);

export default function Hero() {
  const heroRef = useRef(null);
  const canvasRef = useRef(null);
  const [typing, setTyping] = useState({ play: false, instant: false });

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) setTyping({ play: false, instant: true });
    return startCurtain(heroRef.current, canvasRef.current, reduce);
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .from("[data-beam]", { opacity: 0, duration: 2.2, ease: "power1.out" }, 0)
          .from("[data-name-line]", { yPercent: 105, duration: 1.2, stagger: 0.09 }, 0.15)
          .from("[data-machine]", { y: 28, opacity: 0, duration: 1.3 }, 0.25)
          .from("[data-prop]", { y: 14, opacity: 0, duration: 1, stagger: 0.15 }, 0.7)
          .from("[data-wall-plant] .sway-up", { opacity: 0, duration: 1.2, stagger: 0.06 }, 0.4)
          .from("[data-fade]", { opacity: 0, y: 12, duration: 0.8, stagger: 0.08 }, 0.6)
          .call(() => setTyping({ play: true, instant: false }), null, 1.2);
      });
    },
    { scope: heroRef },
  );

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative isolate overflow-hidden max-[900px]:pb-0 min-[901px]:min-h-[min(100svh,1000px)]"
      style={{ background: "radial-gradient(120% 90% at 85% 10%, #fdf0e6 0%, transparent 55%), linear-gradient(100deg, #eeccc4 0%, #f2d6cf 45%, #fbebe4 100%)" }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-35 mix-blend-multiply"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .55 0 0 0 0 .38 0 0 0 0 .36 0 0 0 .22 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
      <div
        data-beam
        aria-hidden="true"
        className="absolute -inset-y-[10%] right-[-10%] left-[20%] -z-10 blur-[6px]"
        style={{ background: "linear-gradient(115deg, transparent 30%, rgba(255,246,226,0.75) 48%, rgba(255,240,214,0.35) 62%, transparent 75%)" }}
      />
      <LeafShadow />

      <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1] h-full w-full" />
      <div data-wall-plant className="absolute right-[-40px] bottom-[-24px] z-[1] w-[140px] min-[901px]:right-[-110px] min-[901px]:z-[3] min-[901px]:w-[clamp(200px,22vw,320px)]">
        <WallPlant className="h-auto w-full" />
      </div>

      <div className="wrap relative z-[2] grid items-start gap-6 pt-[104px] min-[901px]:min-h-[min(100svh,1000px)] min-[901px]:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] min-[901px]:items-end min-[901px]:gap-12 min-[901px]:pt-[110px]">
        <div className="min-[901px]:pb-[14vh]">
          <h1 id="hero-name" className="display text-[clamp(4.6rem,11.5vw,10.5rem)] leading-[0.86] font-[460] tracking-[-0.025em]">
            <span className="block overflow-hidden pb-[0.06em]">
              <span data-name-line className="block">
                Ellen
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.06em]">
              <span data-name-line className="block">
                Lewis
              </span>
            </span>
          </h1>
          <p data-fade className="mt-8 max-w-[32ch] text-[clamp(1.1rem,1.6vw,1.3rem)] leading-[1.55]">
            Building web apps, APIs and data platforms for clients at{" "}
            <a href="https://immediac.com" target="_blank" rel="noopener noreferrer" className="text-link">
              Immediac
            </a>{" "}
            since 2021.
          </p>
          <div data-fade className="mt-7 flex items-center gap-1.5">
            <Link href="/contact" className="btn mr-2">
              Contact
            </Link>
            {socialLinks.map(({ href, label, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="icon-link text-lead">
                <Icon className="h-[22px] w-[22px]" />
              </a>
            ))}
          </div>
        </div>

        <div className="relative mt-10 w-full max-w-[460px] justify-self-center self-end min-[901px]:mt-0 min-[901px]:w-[112%] min-[901px]:max-w-[680px]">
          <Laptop play={typing.play} instant={typing.instant} />
          <div
            data-fade
            className="relative -mt-0.5 -ml-[4%] w-[108%] rounded-t-md px-[22px] pt-4 pb-[18px] text-center"
            style={{ background: "linear-gradient(180deg, #ecc9bd, #e2b9ac)", boxShadow: "inset 0 1px 0 rgba(255,255,255,.6), 0 -1px 0 rgba(59,34,41,.08)" }}
          >
            <p className="font-semibold">Full-stack software developer</p>
            <p className="text-[0.95rem] text-lead-soft">Halifax, NS · Remote</p>
          </div>
        </div>
      </div>
    </section>
  );
}
