import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Container, CtaBand } from "@/components/ui";
import FaqAccordion from "@/components/FaqAccordion";
import LendricIntake from "@/components/LendricIntake";
import TalkToMiaButton from "@/components/TalkToMiaButton";
import { faqs } from "@/content/faqs";
import { loanTypes, steps, features, testimonials } from "@/content/home";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Start Finance | Mortgage Brokers Melbourne – Home, Car, Business & Personal Loans",
  alternates: { canonical: "/" },
};

export default function Home() {
  const homeFaqs = faqs.slice(0, 6);
  return (
    <>
      {/* HERO — the match engine is the hero (Concept 01, Dec 2026) */}
      <section className="relative overflow-hidden grad-hero pt-[72px] text-ink">
        <div className="brand-stripe on-light" />
        <Container className="relative py-14 md:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <p data-hero-item className="mb-5 inline-flex items-center gap-2 rounded-full bg-pale px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-deep">
              <span className="h-2 w-2 rounded-full bg-indigo" /> AI-first mortgage brokers · online 24/7
            </p>
            <h1 data-hero-item className="display text-4xl leading-[1.04] sm:text-5xl lg:text-[58px]">
              The right loan,
              <br />
              <span className="text-indigo">found in 60 seconds</span>
            </h1>
            <p data-hero-item className="mx-auto mt-5 max-w-xl text-lg text-ink-soft">
              Answer a few questions and our AI matches you across 5,000+ products from 40+ lenders — then a real
              broker takes it from match to settlement.
            </p>
          </div>

          <div data-hero-visual className="mx-auto mt-9 w-full max-w-[660px]">
            <div className="rounded-2xl border border-line bg-white p-6 shadow-[var(--shadow-card)] sm:p-7">
              <LendricIntake
                mode="match"
                fallback={
                  <div className="text-center">
                    <Link href="/apply" className="btn btn-primary">
                      Start your application
                    </Link>
                    <p className="mt-2 text-xs text-muted">or call {site.phone}</p>
                  </div>
                }
              />
            </div>
            <p className="mt-3 text-center text-[12.5px] text-muted">
              Free match first — no credit check. The application starts only when you choose a lender.
            </p>
          </div>

          <ol data-hero-item className="mx-auto mt-10 grid max-w-2xl grid-cols-3 gap-3 text-center" aria-label="How it works">
            {[
              ["60-second match", "Free · no credit check"],
              ["Review with your broker", "Real matches, real advice"],
              ["Apply once", "One form, your chosen lender"],
            ].map(([t, d], i) => (
              <li key={t}>
                <span className="mx-auto mb-2 grid h-8 w-8 place-items-center rounded-full border border-line bg-white font-heading text-xs font-bold text-indigo">
                  0{i + 1}
                </span>
                <span className="block font-heading text-[13px] font-semibold">{t}</span>
                <span className="hidden text-[11.5px] text-muted sm:block">{d}</span>
              </li>
            ))}
          </ol>

          <ul data-hero-item className="mt-8 flex flex-wrap justify-center gap-2.5 text-[12.5px] font-semibold text-ink-soft">
            {["$0 broker fee — lenders pay us", "40+ lenders", "1 application", "24/7 AI assistant"].map((c) => (
              <li key={c} className="rounded-full border border-line bg-white px-3.5 py-1.5">
                {c}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* LOAN TYPES */}
      <section className="bg-gradient-to-b from-pale/60 to-white">
        <Container className="py-16 md:py-20">
          <div className="text-center">
            <h2 className="display text-3xl sm:text-4xl">Every lender&apos;s policy. One application.</h2>
            <p className="mx-auto mt-4 max-w-2xl text-ink-soft">
              With our personalised attention, flexible terms and customised loan options – anyone can Start Finance.
            </p>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            {loanTypes.map((l) => (
              <div key={l.name} data-reveal className="card flex flex-col p-5">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-pale">
                  <Image src={l.icon} alt="" width={22} height={22} />
                </span>
                <h3 className="mt-4 text-[15px]">{l.name}</h3>
                <p className="mb-4 mt-1 text-xs text-muted">{l.blurb}</p>
                <Link href={site.applyUrl} className="btn btn-primary mt-auto !px-4 !py-2 text-xs">
                  Apply now
                </Link>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* STEPS */}
      <section>
        <Container className="py-16 md:py-20">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="display text-3xl sm:text-4xl">From match to settled, in six steps</h2>
              <p className="mt-4 max-w-xl text-ink-soft">
                A 60-second AI match starts it. A broker finishes it. One application in between — and you can see
                exactly where you&apos;re up to the whole way.
              </p>
            </div>
            <Link href="/start" className="btn btn-primary">
              Start my match
            </Link>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {steps.map((s) => (
              <div key={s.n} data-reveal className="rounded-2xl bg-pinktint p-7 text-center">
                <Image src={s.img} alt="" width={180} height={140} className="mx-auto h-[140px] w-auto" />
                <p className="mt-5 font-heading text-[11px] font-bold uppercase tracking-[0.16em] text-indigo">Step {s.n}</p>
                <h3 className="mt-1.5 text-lg">{s.text}</h3>
                <p className="mt-2 text-sm text-ink-soft">{s.detail}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* OPEN 24/7 */}
      <section className="bg-deep text-white">
        <Container className="grid items-center gap-10 py-16 md:grid-cols-[1.2fr_1fr] md:py-20">
          <div>
            <h2 className="display text-3xl sm:text-4xl">
              Start at 11pm.
              <br />
              <span className="text-pale">Settle ahead of schedule.</span>
            </h2>
            <p className="mt-4 max-w-xl text-white/80">
              The match runs any hour. Mia answers questions around the clock. Your application starts whenever
              you&apos;re ready — and a broker picks it up first thing. Momentum doesn&apos;t keep business hours.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/start" className="btn btn-primary">
                Start my match
              </Link>
              <TalkToMiaButton className="btn border border-white/30 text-white hover:border-white" />
            </div>
          </div>
          <ul className="space-y-4 text-sm">
            {[
              ["🎥", "Mia — AI video assistant", "Questions answered any hour, no appointment"],
              ["⚡", "60-second match, any time", "Free, no credit check, saved where you left off"],
              ["☎️", "Real brokers, business hours", "Overnight starts get a call back first thing"],
            ].map(([ic, t, d]) => (
              <li key={t} className="flex items-start gap-3 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                <span className="text-xl" aria-hidden="true">{ic}</span>
                <span>
                  <span className="block font-heading font-bold">{t}</span>
                  <span className="text-white/70">{d}</span>
                </span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* ABOUT */}
      <section className="bg-lilac/50">
        <Container className="grid items-center gap-10 py-16 md:grid-cols-2 md:py-20">
          <div className="grid grid-cols-2 gap-4">
            {[
              { t: "What we do", d: "5,000+ loan products. 100% online.", i: "M12 2a10 10 0 100 20 10 10 0 000-20zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" },
              { t: "Who we are", d: "Fast and easy digital loan service.", i: "M12 12a4 4 0 100-8 4 4 0 000 8zm0 2c-3.3 0-8 1.7-8 4v2h16v-2c0-2.3-4.7-4-8-4z" },
              { t: "Why we do it", d: "Save time. Save money.", i: "M5 3v18h2v-7h9l-1.5-3L16 8H7V3H5z" },
            ].map((c, idx) => (
              <div key={c.t} className={`card p-6 ${idx === 0 ? "row-span-2 self-center" : ""}`}>
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-deep text-white">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d={c.i} /></svg>
                </span>
                <h3 className="mt-5 text-lg">{c.t}</h3>
                <p className="mt-2 text-sm text-ink-soft">{c.d}</p>
              </div>
            ))}
          </div>
          <div>
            <span className="eyebrow mb-3">About Us</span>
            <h2 className="display text-3xl sm:text-4xl">Anyone can Start Finance</h2>
            <p className="mt-5 text-ink-soft">
              At Start Finance we believe loans should be stress-free and accessible to all. We take the time to understand
              your needs and find a loan that&apos;s right for you – then keep you informed at every step through to
              settlement.
            </p>
            <Link href="/about-us" className="btn btn-outline mt-7">
              Get to know Start Finance
            </Link>
          </div>
        </Container>
      </section>

      {/* FEATURES */}
      <section className="relative overflow-hidden grad-purple text-white">
        <div className="brand-stripe" />
        <Container className="relative py-16 md:py-20">
          <div className="text-center">
            <h2 className="display text-3xl sm:text-4xl">Why borrowers choose Start Finance</h2>
            <p className="mx-auto mt-4 max-w-2xl text-white/85">
              Help yourself by choosing the trusted finance provider for young Australians and take away the uncertainty.
            </p>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div key={f.title} data-reveal>
                <div className="overflow-hidden rounded-2xl">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={f.img} alt="" className="aspect-[4/3] w-full object-cover grayscale transition duration-300 hover:grayscale-0" loading="lazy" />
                </div>
                <h3 className="mt-4 text-xl">{f.title}</h3>
                <p className="mt-2 text-sm text-white/80">{f.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link href={site.applyUrl} className="btn btn-primary">
              Let&apos;s Start Finance
            </Link>
          </div>
        </Container>
      </section>

      {/* SERVICES + CALCULATORS */}
      <section className="bg-pinktint/60">
        <Container className="grid gap-12 py-16 md:grid-cols-2 md:py-20">
          <div>
            <h2 className="display text-3xl sm:text-4xl">Our services</h2>
            <ul className="mt-8 divide-y divide-ink/15 border-y border-ink/15">
              {[
                { t: "Refinancing", i: "/assets/icons/service-refinancing.svg", h: "/calculators/loan-comparison" },
                { t: "Buying", i: "/assets/icons/service-buying-cart.svg", h: "/calculators/borrowing-power" },
                { t: "Investing", i: "/assets/icons/service-investing-plant.svg", h: "/calculators/rent-vs-buy" },
              ].map((s) => (
                <li key={s.t}>
                  <Link href={s.h} className="flex items-center gap-4 py-5 font-heading text-lg font-bold transition-colors hover:text-purple">
                    <Image src={s.i} alt="" width={28} height={28} />
                    {s.t}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <h2 className="display text-3xl sm:text-4xl">Start Finance calculators</h2>
            <p className="mt-4 max-w-md text-ink-soft">
              Want to calculate repayments, borrowing power, stamp duty or savings? Use our calculators and print your
              results.
            </p>
            <Link href="/calculators" className="btn btn-primary mt-6">
              Let&apos;s do it
            </Link>
            <Image src="/assets/illustrations/calculators.svg" alt="" width={420} height={280} className="mt-6 w-full max-w-[420px]" />
          </div>
        </Container>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-lilac/60">
        <Container className="py-16 md:py-20">
          <div className="text-center">
            <span className="eyebrow mb-3">Testimonials</span>
            <h2 className="display text-3xl sm:text-4xl">What do our customers reckon?</h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <figure key={t.name} className="card p-7">
                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Image key={i} src="/assets/illustrations/review-star.svg" alt="" width={18} height={18} />
                  ))}
                </div>
                <blockquote className="mt-4 text-ink-soft">“{t.quote}”</blockquote>
                <figcaption className="mt-5 flex items-center gap-3">
                  <Image src={t.img} alt="" width={44} height={44} className="rounded-full" />
                  <div>
                    <p className="font-heading text-sm font-bold">{t.name}</p>
                    <p className="text-xs text-muted">{t.where}</p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section>
        <Container className="py-16 md:py-20">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <h2 className="display text-3xl sm:text-4xl">Got questions?</h2>
            <Link href="/faq" className="font-semibold text-purple hover:underline">
              View all FAQs →
            </Link>
          </div>
          <div className="mt-8">
            <FaqAccordion items={homeFaqs} />
          </div>
        </Container>
      </section>

      <CtaBand title="Thank yourself later" />
    </>
  );
}
