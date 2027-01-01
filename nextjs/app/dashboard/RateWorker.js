"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { browserClient } from "../lib/supabase-client";
import { useT } from "../components/LangProvider";

export default function RateWorker({ jobId, workerId, client }) {
  const [stars, setStars] = useState(5);
  const [comment, setComment] = useState("");
  const [message, setMessage] = useState("");
  const [open, setOpen] = useState(false);

  const t = useT();
  const router = useRouter();
  const supabase = browserClient();

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage(t("অপেক্ষা করুন..."));

    const { error } = await supabase.from("ratings").insert({
      job_id: jobId,
      worker_id: workerId,
      client_id: client.id,
      client_name: client.name,
      stars: Number(stars),
      comment: comment,
    });

    if (error) {
      setMessage(
        error.code === "23505"
          ? t("এই কাজে আগেই রেটিং দিয়েছেন।")
          : t("সমস্যা:") + " " + error.message
      );
      return;
    }

    setMessage(t("রেটিং জমা হয়েছে।"));
    router.refresh();
  }

  if (!open) {
    return (
      <div className="mini-end">
        <button
          type="button"
          className="btn-small"
          onClick={() => setOpen(true)}
        >
          {t("রেটিং দিন")}
        </button>
        <span className="dim">{message}</span>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: "10px" }}>
      <div className="field" style={{ marginBottom: "8px" }}>
        <label>{t("কত তারা")}</label>
        <select value={stars} onChange={(e) => setStars(e.target.value)}>
          <option value="5">{t("৫ — খুব ভালো")}</option>
          <option value="4">{t("৪ — ভালো")}</option>
          <option value="3">{t("৩ — মোটামুটি")}</option>
          <option value="2">{t("২ — ভালো নয়")}</option>
          <option value="1">{t("১ — খারাপ")}</option>
        </select>
      </div>

      <div className="field" style={{ marginBottom: "8px" }}>
        <label>{t("এক লাইনে মন্তব্য")}</label>
        <input
          type="text"
          placeholder={t("সময়মতো এসেছে, কাজ পরিষ্কার")}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />
      </div>

      <button type="submit" className="btn-small">
        {t("জমা দিন")}
      </button>

      <span className="dim"> {message}</span>
    </form>
  );
}
