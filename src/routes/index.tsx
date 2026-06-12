import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/Reveal";
import logo from "@/assets/vougiefy-logo.png";
import heroImg from "@/assets/hero.jpg";
import aboutImg from "@/assets/about.jpg";
import stylingImg from "@/assets/service-styling.jpg";
import bridalImg from "@/assets/service-bridal.jpg";
import makeoverImg from "@/assets/service-makeover.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "VOUGIEFY — Luxury Styling, Makeovers & Image Transformation" },
      {
        name: "description",
        content:
          "VOUGIEFY is a luxury fashion styling house — personal styling, makeovers, bridal styling and personal branding. Transforming You, Elevating Every Detail.",
      },
      { property: "og:title", content: "VOUGIEFY — Transforming You, Elevating Every Detail." },
      { property: "og:description", content: "Luxury Styling, Makeovers & Image Transformation." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

const services = [
  { title: "Personal Styling", img: stylingImg, desc: "Curated wardrobes that speak before you do." },
  { title: "Makeovers", img: makeoverImg, desc: "Refined transformations, every detail considered." },
  { title: "Bridal Styling", img: bridalImg, desc: "Timeless elegance for your defining day." },
  { title: "Personal Branding", img: aboutImg, desc: "A visual identity that elevates your presence." },
];

const testimonials = [
  {
    quote:
      "VOUGIEFY didn't just change my wardrobe — they changed the way I carry myself. Pure elegance.",
    name: "Amara L.",
  },
  {
    quote:
      "From consultation to the final look, every detail was intentional. I felt like the most refined version of myself.",
    name: "Sofia R.",
  },
  {
    quote: "An experience of true luxury. Calm, considered and utterly transformative.",
    name: "Helena M.",
  },
];

function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[92vh] items-center justify-center overflow-hidden px-6">
        <div
          className="pointer-events-none absolute left-1/2 top-1/3 size-[60vw] max-w-3xl -translate-x-1/2 -translate-y-1/2 rounded-full bg-secondary/50 blur-3xl animate-soft-float"
          aria-hidden
        />
        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <img
            src={logo}
            alt="VOUGIEFY — luxury fashion styling"
            width={1152}
            height={896}
            className="mx-auto w-full max-w-xl animate-logo-fade"
          />
          <p
            className="mt-6 text-sm uppercase tracking-[0.3em] text-muted-foreground animate-fade-up"
            style={{ animationDelay: "0.6s" }}
          >
            Luxury Styling, Makeovers &amp; Image Transformation
          </p>
          <div
            className="mt-10 animate-fade-up"
            style={{ animationDelay: "0.9s" }}
          >
            <Button asChild variant="luxe" size="luxe">
              <Link to="/contact">Book Consultation</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* About preview */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:px-10">
        <div className="grid items-center gap-14 md:grid-cols-2">
          <Reveal>
            <img
              src={aboutImg}
              alt="The VOUGIEFY styling atelier"
              width={1080}
              height={1920}
              loading="lazy"
              className="aspect-[4/5] w-full object-cover"
            />
          </Reveal>
          <Reveal delay={120}>
            <p className="text-xs uppercase tracking-[0.3em] text-accent">Our Story</p>
            <h2 className="mt-5 text-4xl leading-tight md:text-5xl">
              The art of refined transformation.
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
              VOUGIEFY is a luxury fashion house devoted to styling, makeovers and image
              transformation. We believe true elegance is found in the details — the cut, the
              tone, the quiet confidence of being entirely yourself.
            </p>
            <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
              Each transformation is a private, considered experience, tailored to the woman
              behind it.
            </p>
            <div className="mt-8">
              <Button asChild variant="luxeOutline" size="luxe">
                <Link to="/about">Discover VOUGIEFY</Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Services preview */}
      <section className="bg-secondary/30 py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <Reveal className="text-center">
            <p className="text-xs uppercase tracking-[0.3em] text-accent">What We Offer</p>
            <h2 className="mt-5 text-4xl md:text-5xl">Signature Services</h2>
          </Reveal>
          <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={i * 100}>
                <div className="group">
                  <div className="overflow-hidden">
                    <img
                      src={s.img}
                      alt={s.title}
                      width={1024}
                      height={1280}
                      loading="lazy"
                      className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="mt-5 font-serif text-2xl">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-14 text-center">
            <Button asChild variant="luxeOutline" size="luxe">
              <Link to="/services">View All Services</Link>
            </Button>
          </Reveal>
        </div>
      </section>

      {/* Featured before & after */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:px-10">
        <Reveal className="text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-accent">Featured Work</p>
          <h2 className="mt-5 text-4xl md:text-5xl">Before &amp; After</h2>
        </Reveal>
        <div className="mt-16 grid gap-10 md:grid-cols-2">
          {[
            { before: makeoverImg, after: stylingImg, label: "Editorial Makeover" },
            { before: aboutImg, after: bridalImg, label: "Bridal Transformation" },
          ].map((pair, i) => (
            <Reveal key={pair.label} delay={i * 120}>
              <div className="grid grid-cols-2 gap-px bg-border">
                <div className="relative">
                  <img
                    src={pair.before}
                    alt={`${pair.label} before`}
                    width={1024}
                    height={1280}
                    loading="lazy"
                    className="aspect-[3/4] w-full object-cover"
                  />
                  <span className="absolute left-3 top-3 bg-background/80 px-3 py-1 text-[0.6rem] uppercase tracking-[0.2em] text-primary">
                    Before
                  </span>
                </div>
                <div className="relative">
                  <img
                    src={pair.after}
                    alt={`${pair.label} after`}
                    width={1024}
                    height={1280}
                    loading="lazy"
                    className="aspect-[3/4] w-full object-cover"
                  />
                  <span className="absolute left-3 top-3 bg-primary/90 px-3 py-1 text-[0.6rem] uppercase tracking-[0.2em] text-primary-foreground">
                    After
                  </span>
                </div>
              </div>
              <p className="mt-4 text-center text-sm uppercase tracking-[0.2em] text-muted-foreground">
                {pair.label}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-secondary/30 py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <Reveal className="text-center">
            <p className="text-xs uppercase tracking-[0.3em] text-accent">Kind Words</p>
            <h2 className="mt-5 text-4xl md:text-5xl">Client Testimonials</h2>
          </Reveal>
          <div className="mt-16 grid gap-10 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 100}>
                <figure className="flex h-full flex-col border border-border/70 bg-background p-8 text-center">
                  <blockquote className="flex-1 font-serif text-xl italic leading-relaxed text-primary">
                    “{t.quote}”
                  </blockquote>
                  <figcaption className="mt-6 text-xs uppercase tracking-[0.25em] text-muted-foreground">
                    {t.name}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-3xl px-6 py-28 text-center">
        <Reveal>
          <h2 className="text-4xl leading-tight md:text-5xl">
            Begin your transformation.
          </h2>
          <p className="mx-auto mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
            A private consultation is the first step toward your most elevated self.
          </p>
          <div className="mt-10">
            <Button asChild variant="luxe" size="luxe">
              <Link to="/contact">Book Consultation</Link>
            </Button>
          </div>
        </Reveal>
      </section>
    </>
  );
}
