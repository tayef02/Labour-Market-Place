"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { browserClient } from "../lib/supabase-client";
import { useT } from "../components/LangProvider";

export default function ReplyComplaint({ id, reply }) {
  const [text, setText] = useState(reply || "");
  const [message, setMessage] = useState("");
  const [open, setOpen] = useState(false);

  const t = useT();
  const router = useRouter();
  const supabase = browserClient();

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("...");

    const { error } = await supabase
      .from("complaints")
      .update({ reply: text, status: "answered" })
      .eq("id", id);

    if (error) {
      setMessage(error.message);
      return;
    }

    setMessage("");
    setOpen(false);
    router.refresh();
  }

  if (!open) {
    return (
      <>
        {reply ? <p>{reply}</p> : <span className="dim">{t("উত্তর দেওয়া হয়নি")}</span>}
        <br />
        <button type="button" className="btn-small" onClick={() => setOpen(true)}>
          {reply ? t("বদলান") : t("উত্তর দিন")}
        </button>
      </>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="field" style={{ marginBottom: "8px" }}>
        <textarea
          rows="3"
          placeholder={t("উত্তর লিখুন")}
          value={text}
          onChange={(e) => setText(e.target.value)}
          required
        ></textarea>
      </div>

      <button type="submit" className="btn-small">
        {t("পাঠান")}
      </button>

      <button
        type="button"
        className="btn btn-line btn-small"
        onClick={() => setOpen(false)}
      >
        {t("বাদ")}
      </button>

      <span className="dim"> {message}</span>
    </form>
  );
}
