import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui";
import LendricIntake from "@/components/LendricIntake";
import AskMia from "@/components/AskMia";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Start your match | Start Finance",
  description:
    "Four quick questions, a free AI loan match across 40+ lenders, then a real broker. No credit check until you choose to apply.",
  alternates: { canonical: "/start" },
};

const stages = [
  { n: 1, t: "About you", d: "4 quick questions", live: true },
  { n: 2, t: "Your matches", d: "AI-ranked, policy-aware" },
  { n: 3, t: "Broker review", d: "A real person calls you" },
  { n: 4, t: "Application", d: "One form, your chosen lender" },
];

export default function Start() {
  return (
    <section className="grad-hero min-h-screen pt-[72px]">
      <Container className="py-10 md:py-14">
        <div className="mx-auto mb-8 max-w-2xl text-center">
          <h1 className="display text-3xl sm:text-4xl">Start your match</h1>
          <p className="mt-3 text-ink-soft">
            The match is free and takes about a minute. Applying comes later — only if a match is right for you.
          </p>
        </div>

        <div className="grid overflow-hidden rounded-2xl border border-line bg-white shadow-[var(--shadow-card)] md:grid-cols-[230px_1fr_210px]">
          {/* stage rail */}
          <ol className="flex gap-1 overflow-x-auto border-b border-line bg-lilac p-4 md:flex-col md:border-b-0 md:border-r md:p-5" aria-label="Application stages">
            {stages.map((s) => (
              <li
                key={s.n}
                aria-current={s.live ? "step" : undefined}
                className={`flex min-w-[150px] items-start gap-2.5 rounded-xl p-2.5 text-[12px] ${
                  s.live ? "bg-white text-ink shadow-[var(--shadow-card)]" : "text-muted"
                }`}
              >
                <span
                  className={`mt-0.5 grid h-5 w-5 flex-shrink-0 place-items-center rounded-full border font-heading text-[10px] font-bold ${
                    s.live ? "border-indigo bg-indigo text-white" : "border-line bg-white"
                  }`}
                >
                  {s.n}
                </span>
                <span>
                  <span className="block font-heading text-[12.5px] font-semibold">{s.t}</span>
                  <span className="text-[11px] text-muted">{s.d}</span>
                </span>
              </li>
            ))}
          </ol>

          {/* the engine */}
          <div className="p-6 sm:p-7">
            <LendricIntake
              mode="match"
              fallback={
                <div className="text-center">
                  <Link href="/apply" className="btn btn-primary">
                    Start a plain application instead
                  </Link>
                  <p className="mt-2 text-xs text-muted">or call {site.phone}</p>
                </div>
              }
            />
          </div>

          {/* facts */}
          <aside className="flex flex-col gap-4 border-t border-line p-5 md:border-l md:border-t-0">
            <div className="text-xs text-muted">
              <b className="block font-heading text-[13px] text-ink">~60 seconds</b>to your first match
            </div>
            <div className="text-xs text-muted">
              <b className="block font-heading text-[13px] text-ink">No credit impact</b>soft information only until you apply
            </div>
            <div className="text-xs text-muted">
              <b className="block font-heading text-[13px] text-ink">$0 to you</b>lenders pay our fee, disclosed up front
            </div>
            <div className="mt-auto">
              <AskMia />
            </div>
          </aside>
        </div>

        <p className="mt-4 text-center text-xs text-muted">
          Prefer a person first? Call{" "}
          <a href={site.phoneHref} className="font-semibold text-indigo">
            {site.phone}
          </a>{" "}
          — brokers are available business hours; Mia is online 24/7.
        </p>
      </Container>
    </section>
  );
}
