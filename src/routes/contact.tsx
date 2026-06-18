import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Reveal } from "@/components/Reveal";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import { Instagram, Mail, MapPin, MessageCircle } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — VOUGIEFY" },
      {
        name: "description",
        content:
          "Book a private consultation with VOUGIEFY. Reach us by form, WhatsApp, Instagram or email for luxury styling and image transformation.",
      },
      { property: "og:title", content: "Contact — VOUGIEFY" },
      { property: "og:description", content: "Book a private luxury styling consultation." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

function Contact() {
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      (e.target as HTMLFormElement).reset();
      toast.success("Thank you. We'll be in touch shortly.");
    }, 700);
  };

  return (
    <>
      <Toaster />
      <section className="mx-auto max-w-4xl px-6 py-24 text-center md:py-32">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.3em] text-accent">Get In Touch</p>
          <h1 className="mt-5 text-5xl leading-tight md:text-6xl">Begin the conversation.</h1>
          <p className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-muted-foreground">
            Share a few details and we'll arrange your private consultation.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-28 md:px-10">
        <div className="grid gap-16 md:grid-cols-2">
          <Reveal>
            <form onSubmit={onSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-xs uppercase tracking-[0.2em]">
                  Name
                </Label>
                <Input
                  id="name"
                  name="name"
                  required
                  className="rounded-none border-border bg-background"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="text-xs uppercase tracking-[0.2em]">
                  Email
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="rounded-none border-border bg-background"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone" className="text-xs uppercase tracking-[0.2em]">
                  Phone
                </Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  className="rounded-none border-border bg-background"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message" className="text-xs uppercase tracking-[0.2em]">
                  Message
                </Label>
                <Textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  className="rounded-none border-border bg-background"
                />
              </div>
              <Button
                type="submit"
                variant="luxe"
                size="luxe"
                disabled={submitting}
                className="w-full"
              >
                {submitting ? "Sending…" : "Send Message"}
              </Button>
            </form>
          </Reveal>

          <Reveal delay={120} className="space-y-8">
            <a
              href="https://wa.me/10000000000"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 border border-border/70 bg-background p-6 transition-all duration-500 hover:scale-[1.02] hover:shadow-[0_24px_60px_-30px_oklch(0.34_0.045_55_/_0.45)]"
            >
              <MessageCircle className="size-5 text-accent" />
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">WhatsApp</p>
                <p className="font-serif text-lg">Message us directly</p>
              </div>
            </a>
            <a
              href="https://instagram.com/vougiefy"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 border border-border/70 bg-background p-6 transition-all duration-500 hover:scale-[1.02] hover:shadow-[0_24px_60px_-30px_oklch(0.34_0.045_55_/_0.45)]"
            >
              <Instagram className="size-5 text-accent" />
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  Instagram
                </p>
                <p className="font-serif text-lg">@vougiefy</p>
              </div>
            </a>
            <a
              href="mailto:hello@vougiefy.com"
              className="flex items-center gap-4 border border-border/70 bg-background p-6 transition-all duration-500 hover:scale-[1.02] hover:shadow-[0_24px_60px_-30px_oklch(0.34_0.045_55_/_0.45)]"
            >
              <Mail className="size-5 text-accent" />
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Email</p>
                <p className="font-serif text-lg">hello@vougiefy.com</p>
              </div>
            </a>
            <div className="flex items-center gap-4 border border-border/70 bg-background p-6">
              <MapPin className="size-5 text-accent" />
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Location</p>
                <p className="font-serif text-lg">By appointment, worldwide</p>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-20">
          <div className="overflow-hidden border border-border/70">
            <iframe
              title="VOUGIEFY location"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-0.16%2C51.49%2C-0.12%2C51.52&layer=mapnik"
              className="h-[400px] w-full grayscale"
              loading="lazy"
            />
          </div>
        </Reveal>
      </section>
    </>
  );
}
