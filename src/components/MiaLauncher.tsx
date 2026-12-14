"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";

const MIA_API = process.env.NEXT_PUBLIC_MIA_API || "https://start-finance-voice.onrender.com";

/**
 * Talk to Mia – floating launcher + video panel (ported from the AI site).
 * Opens on click, on the Lendric widget's "prefer to talk" event, or on a
 * `mia:open` CustomEvent dispatched anywhere (e.g. the /start sidebar).
 */
export default function MiaLauncher() {
  const [open, setOpen] = useState(false);
  const [phase, setPhase] = useState<"intro" | "connecting" | "live" | "ended">("intro");
  const [err, setErr] = useState("");
  const [left, setLeft] = useState("");
  const [frameUrl, setFrameUrl] = useState("");
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const close = useCallback(() => {
    setOpen(false);
    if (timerRef.current) clearInterval(timerRef.current);
    setLeft("");
    setFrameUrl("");
    setPhase((p) => (p === "live" ? "ended" : "intro"));
  }, []);

  useEffect(() => {
    const show = () => setOpen(true);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("lendric-intake:talk", show);
    document.addEventListener("mia:open", show);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("lendric-intake:talk", show);
      document.removeEventListener("mia:open", show);
      document.removeEventListener("keydown", onKey);
    };
  }, [close]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  async function start() {
    setPhase("connecting");
    setErr("");
    try {
      const r = await fetch(`${MIA_API}/tavus/conversation`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: "{}",
      });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || "Could not start");
      setFrameUrl(j.url);
      setPhase("live");
      const endsAt = Date.now() + (j.maxSeconds || 300) * 1000;
      timerRef.current = setInterval(() => {
        const s = Math.max(0, Math.round((endsAt - Date.now()) / 1000));
        setLeft(`${Math.floor(s / 60)}:${`0${s % 60}`.slice(-2)} left`);
        if (s <= 0) close();
      }, 1000);
    } catch (e) {
      setPhase("intro");
      setErr(`${e instanceof Error ? e.message : "Could not start"} — you can call us on ${site.phone} instead.`);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        className="fixed bottom-14 right-7 z-40 inline-flex items-center gap-2.5 rounded-full bg-indigo py-3 pl-3 pr-5 font-heading text-sm font-bold text-white shadow-[0_10px_30px_rgba(84,41,255,0.45)] transition-transform hover:-translate-y-0.5 max-sm:bottom-9 max-sm:right-4"
      >
        <span className="grid h-8 w-8 place-items-center rounded-full bg-white/20 text-base" aria-hidden="true">🎥</span>
        Talk to Mia
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Video chat with Mia"
          className="fixed inset-0 z-[120] flex items-center justify-center bg-deep/80 p-4 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <div className="w-full max-w-[880px] overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3.5">
              <h3 className="flex items-center gap-2.5 font-heading text-base font-bold text-ink">
                Mia
                <span className="rounded-full border border-line px-2.5 py-0.5 font-body text-[11px] font-semibold uppercase tracking-wider text-muted">
                  AI video assistant
                </span>
              </h3>
              <div className="flex items-center gap-3">
                {left && <span className="font-body text-[13px] tabular-nums text-muted">{left}</span>}
                <button type="button" onClick={close} className="rounded-lg border border-line px-3 py-1.5 text-[13px] text-ink hover:border-indigo">
                  Close
                </button>
              </div>
            </div>

            {phase === "live" && frameUrl ? (
              <div className="relative aspect-[16/10] bg-black max-sm:aspect-[3/4]">
                <iframe
                  src={frameUrl}
                  allow="camera; microphone; autoplay; display-capture; fullscreen"
                  title="Video chat with Mia"
                  className="absolute inset-0 h-full w-full border-0"
                />
              </div>
            ) : (
              <div className="px-6 py-8 text-center">
                <p className="mx-auto max-w-md text-sm text-ink-soft">
                  {phase === "ended"
                    ? "Thanks for chatting with Mia. If you asked for a call back, a broker will be in touch within one business day."
                    : "Mia is Start Finance's AI assistant. She can explain how we work, the launch offer and what you'd need to get started — and take your details if you'd like a broker to call you."}
                </p>
                <button
                  type="button"
                  onClick={start}
                  disabled={phase === "connecting"}
                  className="btn btn-primary mt-5 disabled:opacity-60"
                >
                  {phase === "connecting" ? "Connecting…" : phase === "ended" ? "Chat again" : "Start video chat"}
                </button>
                {err && <p className="mt-3 text-[13px] text-coral">{err}</p>}
                <p className="mt-4 text-[11.5px] text-muted">Video sessions run for up to 5 minutes. No camera required on your side.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
