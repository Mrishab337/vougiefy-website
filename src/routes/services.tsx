import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/Reveal";
import stylingImg from "@/assets/service-styling.jpg";
import bridalImg from "@/assets/service-bridal.jpg";
import makeoverImg from "@/assets/service-makeover.jpg";
import aboutImg from "@/assets/about.jpg";
import heroImg from "@/assets/hero.jpg";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — VOUGIEFY Luxury Styling" },
      {
        name: "description",
        content:
          "Explore VOUGIEFY services: personal styling, bridal styling, event styling, personal branding, makeovers and wardrobe consultation.",
      },
      { property: "og:title", content: "Services — VOUGIEFY" },
      {
        property: "og:description",
        content: "Luxury styling, makeovers and image transformation.",
      },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: Services,
});

const services = [
  {
    title: "Personal Styling",
    img: stylingImg,
    desc: "A wardrobe curated to your silhouette, lifestyle and aspirations.",
  },
  {
    title: "Bridal Styling",
    img: bridalImg,
    desc: "Timeless, considered elegance for your most defining moments.",
  },
  {
    title: "Event Styling",
    img: heroImg,
    desc: "Make every entrance unforgettable with looks built for the occasion.",
  },
  {
    title: "Personal Branding",
    img: aboutImg,
    desc: "A cohesive visual identity that elevates your professional presence.",
  },
  {
    title: "Makeovers",
    img: makeoverImg,
    desc: "Refined head-to-toe transformations, every detail intentional.",
  },
  {
    title: "Wardrobe Consultation",
    img: stylingImg,
    desc: "Edit, refine and reimagine your closet into an effortless capsule.",
  },
];

function Services() {
  return (
    <>
      <section className="mx-auto max-w-4xl px-6 py-24 text-center md:py-32">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.3em] text-accent">Our Services</p>
          <h1 className="mt-5 text-5xl leading-tight md:text-6xl">Crafted for the discerning.</h1>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
            Every service is a private, bespoke experience — designed to reveal the most refined
            version of you.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-28 md:px-10">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 100}>
              <article className="group flex h-full flex-col border border-border/60 bg-background transition-all duration-500 hover:scale-[1.02] hover:shadow-[0_24px_60px_-30px_oklch(0.34_0.045_55_/_0.45)]">
                <div className="overflow-hidden">
                  <img
                    src={s.img}
                    alt={s.title}
                    width={1024}
                    height={1024}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-8">
                  <h2 className="font-serif text-2xl">{s.title}</h2>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {s.desc}
                  </p>
                  <div className="mt-7">
                    <Button asChild variant="luxeOutline" size="luxe">
                      <Link to="/contact">Book Now</Link>
                    </Button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
