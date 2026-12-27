"use client";

import { useRouter } from "next/navigation";
import { useLang } from "./LangProvider";

export default function LangSwitch() {
  const lang = useLang();
  const router = useRouter();

  function flip() {
    const next = lang === "en" ? "bn" : "en";
    document.cookie = "lmp_lang=" + next + "; path=/; max-age=31536000";
    router.refresh();
  }

  return (
    <button type="button" className="btn btn-line btn-small" onClick={flip}>
      {lang === "en" ? "বাংলা" : "EN"}
    </button>
  );
}
