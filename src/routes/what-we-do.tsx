import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/Reveal";
import stylingImg from "@/assets/service-styling.jpg";
import bridalImg from "@/assets/service-bridal.jpg";
import makeoverImg from "@/assets/service-makeover.jpg";
import aboutImg from "@/assets/about.jpg";
import heroImg from "@/assets/hero.jpg";

export const Route = createFileRoute("/what-we-do")({
  head: () => ({
    meta: [
      { title: "What We Do — VOUGIEFY" },
      {
        name: "description",
        content:
          "Styling, makeovers, bridal transformation, personal branding and fashion consultation — the VOUGIEFY approach to image transformation.",
      },
      { property: "og:title", content: "What We Do — VOUGIEFY" },
      { property: "og:description", content: "The VOUGIEFY approach to image transformation." },
      { property: "og:url", content: "/what-we-do" },
    ],
    links: [{ rel: "canonical", href: "/what-we-do" }],
  }),
  component: WhatWeDo,
});

const blocks = [
  {
    n: "01",
    title: "Styling",
    img: stylingImg,
    desc: "We build wardrobes with intention — silhouettes, tones and textures chosen to honour who you are and where you're going. Styling at VOUGIEFY is never trend-led; it is timeless and entirely yours.",
  },
  {
    n: "02",
    title: "Makeovers",
    img: makeoverImg,
    desc: "A complete, considered reinvention. From hair and complexion to posture and presence, we refine every element until the reflection matches the woman within.",
  },
  {
    n: "03",
    title: "Bridal Transformation",
    img: bridalImg,
    desc: "Your defining day deserves quiet perfection. We craft bridal looks of enduring elegance — softly luminous, deeply personal and unforgettable.",
  },
  {
    n: "04",
    title: "Personal Branding",
    img: aboutImg,
    desc: "Your image is your introduction. We shape a cohesive visual identity that communicates authority, warmth and refinement across every room you enter.",
  },
  {
    n: "05",
    title: "Fashion Consultation",
    img: heroImg,
    desc: "Considered guidance for the modern wardrobe — capsule edits, seasonal direction and the confidence to dress effortlessly, every single day.",
  },
];

function WhatWeDo() {
  return (
    <>
      <section className="mx-auto max-w-4xl px-6 py-24 text-center md:py-32">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.3em] text-accent">What We Do</p>
          <h1 className="mt-5 text-5xl leading-tight md:text-6xl">
            An editorial approach to transformation.
          </h1>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-28 md:px-10">
        <div className="space-y-24 md:space-y-32">
          {blocks.map((b, i) => (
            <div
              key={b.title}
              className="grid items-center gap-12 md:grid-cols-2"
            >
              <Reveal className={i % 2 === 1 ? "md:order-2" : ""}>
                <img
                  src={b.img}
                  alt={b.title}
                  width={1024}
                  height={1024}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover"
                />
              </Reveal>
              <Reveal delay={120} className={i % 2 === 1 ? "md:order-1" : ""}>
                <span className="font-serif text-5xl text-border">{b.n}</span>
                <h2 className="mt-3 text-4xl md:text-5xl">{b.title}</h2>
                <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
                  {b.desc}
                </p>
              </Reveal>
            </div>
          ))}
        </div>

        <Reveal className="mt-28 text-center">
          <Button asChild variant="luxe" size="luxe">
            <Link to="/contact">Book Consultation</Link>
          </Button>
        </Reveal>
      </section>
    </>
  );
}
