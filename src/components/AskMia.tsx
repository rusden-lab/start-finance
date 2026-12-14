"use client";

/** Small "Ask Mia" prompt card — opens the site-wide Mia launcher. */
export default function AskMia() {
  return (
    <div className="rounded-xl border border-line bg-lilac p-4 text-xs text-ink-soft">
      <p className="mb-1 font-heading text-[13px] font-bold text-ink">🎥 Stuck? Ask Mia</p>
      <p>Our AI assistant can explain any question, any hour.</p>
      <button
        type="button"
        onClick={() => document.dispatchEvent(new CustomEvent("mia:open"))}
        className="mt-2 text-[12px] font-semibold text-indigo underline underline-offset-2 hover:text-purple"
      >
        Open video chat
      </button>
    </div>
  );
}
