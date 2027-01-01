"use client";

import { useT } from "./LangProvider";

const sentences = [
  "৫ বছরের বেশি কাজ করছি",
  "নিজের যন্ত্রপাতি আছে",
  "সময়মতো কাজে আসি",
  "জেলার বাইরেও যেতে পারি",
  "ছুটির দিনেও কাজ করি",
  "দলবেঁধে কাজ করার অভিজ্ঞতা আছে",
];

export default function AboutChips({ value, onChange }) {
  const t = useT();

  function toggle(line) {
    var written = value || "";
    var parts = written
      .split("।")
      .map(function (one) {
        return one.trim();
      })
      .filter(function (one) {
        return one !== "";
      });

    var at = parts.indexOf(line);

    if (at === -1) {
      parts.push(line);
    } else {
      parts.splice(at, 1);
    }

    onChange(parts.length === 0 ? "" : parts.join("। ") + "।");
  }

  function isOn(line) {
    return (value || "").indexOf(line) !== -1;
  }

  return (
    <div className="chip-row">
      {sentences.map((line) => (
        <button
          type="button"
          key={line}
          className={"chip" + (isOn(line) ? " on" : "")}
          onClick={() => toggle(line)}
          aria-pressed={isOn(line)}
        >
          {t(line)}
        </button>
      ))}
    </div>
  );
}
