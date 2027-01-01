"use client";

import { useT } from "./LangProvider";
import Speak from "./Speak";

function WorkerDrawing() {
  return (
    <svg viewBox="0 0 120 100" width="100%" height="88" aria-hidden="true">
      <circle cx="60" cy="34" r="15" fill="#F4C9A3" />
      <path
        d="M41 30a19 19 0 0 1 38 0z"
        fill="#FFB020"
      />
      <rect x="36" y="29" width="48" height="4" rx="2" fill="#E09600" />
      <path
        d="M34 96v-18a18 18 0 0 1 18-18h16a18 18 0 0 1 18 18v18z"
        fill="#1B5CFF"
      />
      <path d="M54 60h12l-6 12z" fill="#CFE0FF" />
      <rect
        x="84"
        y="58"
        width="6"
        height="26"
        rx="3"
        fill="#6B7280"
        transform="rotate(18 87 71)"
      />
      <path d="M86 52l14 7-5 9-13-8z" fill="#9AA4B2" />
    </svg>
  );
}

function ClientDrawing() {
  return (
    <svg viewBox="0 0 120 100" width="100%" height="88" aria-hidden="true">
      <circle cx="60" cy="32" r="15" fill="#F4C9A3" />
      <path d="M45 26a15 15 0 0 1 30 0v2H45z" fill="#3F3A36" />
      <path
        d="M32 96v-18a18 18 0 0 1 18-18h20a18 18 0 0 1 18 18v18z"
        fill="#0F7B5A"
      />
      <path d="M52 60h16v10l-8 5-8-5z" fill="#FFFFFF" />
      <rect x="74" y="56" width="26" height="32" rx="3" fill="#FFFFFF" />
      <rect x="74" y="56" width="26" height="32" rx="3" fill="none" stroke="#9AA4B2" strokeWidth="2" />
      <rect x="84" y="52" width="8" height="7" rx="2" fill="#9AA4B2" />
      <rect x="79" y="66" width="16" height="3" rx="1.5" fill="#CBD5E1" />
      <rect x="79" y="73" width="16" height="3" rx="1.5" fill="#CBD5E1" />
      <rect x="79" y="80" width="10" height="3" rx="1.5" fill="#CBD5E1" />
    </svg>
  );
}

export default function RolePicker({ value, onPick }) {
  const t = useT();

  const choices = [
    ["worker", "কাজ খুঁজছি", "আমি কাজ করি", <WorkerDrawing key="w" />],
    ["client", "লোক দরকার", "আমি কাজ দিই", <ClientDrawing key="c" />],
  ];

  return (
    <div className="field">
      <label>
        {t("আমি এসেছি")} <Speak say={t("আমি এসেছি")} />
      </label>

      <div className="pick-two">
        {choices.map(([key, big, small, drawing]) => (
          <button
            type="button"
            key={key}
            className={"pick-card" + (value === key ? " on" : "")}
            onClick={() => onPick(key)}
            aria-pressed={value === key}
          >
            {drawing}
            <b>{t(big)}</b>
            <span>{t(small)}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
