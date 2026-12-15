"use client";

/** Opens the site-wide Mia video launcher. Style via className from the caller. */
export default function TalkToMiaButton({ className = "btn btn-outline" }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={() => document.dispatchEvent(new CustomEvent("mia:open"))}>
      🎥 Talk to Mia
    </button>
  );
}
