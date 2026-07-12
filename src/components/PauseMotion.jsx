import { useEffect, useState } from "react";

const STORAGE_KEY = "kpz-motion-paused";

export default function PauseMotion() {
  const [paused, setPaused] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) === "true";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle("motion-paused", paused);
    try {
      localStorage.setItem(STORAGE_KEY, String(paused));
    } catch {
      // private browsing / storage disabled - toggle still works for the session
    }
  }, [paused]);

  const label = paused ? "Resume animations" : "Pause animations";

  return (
    <button
      type="button"
      className="motion-toggle"
      aria-pressed={paused}
      aria-label={label}
      title={label}
      onClick={() => setPaused((p) => !p)}
    >
      {paused ? (
        <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
          <path
            d="M8 5.5v13a1 1 0 0 0 1.53.85l10-6.5a1 1 0 0 0 0-1.7l-10-6.5A1 1 0 0 0 8 5.5Z"
            fill="currentColor"
          />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
          <rect
            x="6"
            y="5"
            width="4.5"
            height="14"
            rx="1.5"
            fill="currentColor"
          />
          <rect
            x="13.5"
            y="5"
            width="4.5"
            height="14"
            rx="1.5"
            fill="currentColor"
          />
        </svg>
      )}
    </button>
  );
}
