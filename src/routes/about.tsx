import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/Reveal";
import aboutImg from "@/assets/about.jpg";
import stylingImg from "@/assets/service-styling.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — VOUGIEFY" },
      {
        name: "description",
        content:
          "Every transformation begins with confidence. Discover the founder story, mission, vision and values behind VOUGIEFY.",
      },
      { property: "og:title", content: "About — VOUGIEFY" },
      { property: "og:description", content: "Every transformation begins with confidence." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

const values = [
  { title: "Discretion", desc: "Every experience is private, considered and entirely yours." },
  { title: "Craft", desc: "Detail is everything. We obsess over the smallest refinements." },
  { title: "Timelessness", desc: "We design for enduring elegance, never fleeting trends." },
  { title: "Confidence", desc: "Our purpose is to help you feel entirely, unmistakably yourself." },
];

function About() {
  return (
    <>
      <section className="mx-auto max-w-4xl px-6 py-24 text-center md:py-32">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.3em] text-accent">About VOUGIEFY</p>
          <h1 className="mt-5 text-5xl leading-tight md:text-6xl">
            Every Transformation Begins With Confidence.
          </h1>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24 md:px-10">
        <div className="grid items-center gap-14 md:grid-cols-2">
          <Reveal>
            <img
              src={aboutImg}
              alt="The VOUGIEFY founder and atelier"
              width={1080}
              height={1920}
              loading="lazy"
              className="aspect-[4/5] w-full object-cover"
            />
          </Reveal>
          <Reveal delay={120}>
            <p className="text-xs uppercase tracking-[0.3em] text-accent">Founder Story</p>
            <h2 className="mt-5 text-4xl md:text-5xl">A house built on detail.</h2>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground">
              VOUGIEFY was founded on a single belief: that the way we present ourselves to the
              world should reflect the very best of who we are. What began as an intimate styling
              practice has grown into a luxury house devoted to image transformation.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Every client is met with patience, care and an unwavering eye for detail — because
              true transformation is never rushed.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-secondary/30 py-24">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 md:grid-cols-2 md:px-10">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.3em] text-accent">Our Mission</p>
            <h3 className="mt-4 text-3xl md:text-4xl">
              To reveal confidence through considered style.
            </h3>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              We exist to help women feel elevated, assured and entirely themselves — through
              styling, makeovers and image transformation crafted with intention.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <p className="text-xs uppercase tracking-[0.3em] text-accent">Our Vision</p>
            <h3 className="mt-4 text-3xl md:text-4xl">A new standard for personal luxury.</h3>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              To become the most trusted name in luxury image transformation — synonymous with
              elegance, discretion and timeless beauty.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 md:px-10">
        <Reveal className="text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-accent">Core Values</p>
          <h2 className="mt-5 text-4xl md:text-5xl">What we stand for.</h2>
        </Reveal>
        <div className="mt-16 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 80}>
              <div className="h-full bg-background p-8 text-center">
                <h3 className="font-serif text-2xl">{v.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{v.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section
        className="relative isolate overflow-hidden bg-cover bg-center py-32 text-center"
        style={{
          backgroundImage: `linear-gradient(oklch(0.34 0.045 55 / 0.55), oklch(0.34 0.045 55 / 0.55)), url(${stylingImg})`,
        }}
      >
        <Reveal>
          <h2 className="mx-auto max-w-2xl px-6 text-4xl leading-tight text-primary-foreground md:text-5xl">
            Ready to begin your transformation?
          </h2>
          <div className="mt-10">
            <Button
              asChild
              variant="luxeOutline"
              size="luxe"
              className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
            >
              <Link to="/contact">Book Consultation</Link>
            </Button>
          </div>
        </Reveal>
      </section>
    </>
  );
}
