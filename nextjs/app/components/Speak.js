"use client";

import { useState } from "react";
import { useLang } from "./LangProvider";

/* Reads a label out loud for anyone who cannot read it. The browser's
   own voice is used, so nothing is sent anywhere and nothing is paid
   for. A phone with no Bangla voice installed stays silent, so the
   button says so rather than looking broken.                        */

export default function Speak({ say }) {
  const [busy, setBusy] = useState(false);
  const lang = useLang();

  function talk() {
    if (typeof window === "undefined" || !window.speechSynthesis) {
      return;
    }

    window.speechSynthesis.cancel();

    var words = new SpeechSynthesisUtterance(say);
    var wanted = lang === "en" ? "en" : "bn";

    var voices = window.speechSynthesis.getVoices() || [];
    var picked = null;

    for (var i = 0; i < voices.length; i++) {
      if (voices[i].lang && voices[i].lang.toLowerCase().indexOf(wanted) === 0) {
        picked = voices[i];
        break;
      }
    }

    if (picked != null) {
      words.voice = picked;
    }

    words.lang = wanted === "bn" ? "bn-BD" : "en-US";
    words.rate = 0.9;

    words.onstart = function () {
      setBusy(true);
    };

    words.onend = function () {
      setBusy(false);
    };

    words.onerror = function () {
      setBusy(false);
    };

    window.speechSynthesis.speak(words);
  }

  return (
    <button
      type="button"
      className={"speak" + (busy ? " on" : "")}
      onClick={talk}
      title={say}
      aria-label={say}
    >
      <svg
        viewBox="0 0 24 24"
        width="17"
        height="17"
        fill="none"
        stroke="#1B5CFF"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M4 9.5h3.5L12 5.5v13L7.5 14.5H4z" />
        <path d="M16 9.5a4 4 0 0 1 0 5" />
        <path d="M18.5 7a7.5 7.5 0 0 1 0 10" />
      </svg>
    </button>
  );
}
