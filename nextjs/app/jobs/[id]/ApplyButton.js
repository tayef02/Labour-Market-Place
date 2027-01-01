"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { browserClient } from "../../lib/supabase-client";
import { useT } from "../../components/LangProvider";

export default function ApplyButton({ jobId, profile }) {
  const [message, setMessage] = useState("");
  const [kind, setKind] = useState("");

  const t = useT();
  const router = useRouter();
  const supabase = browserClient();

  async function handleClick() {
    setKind("");
    setMessage(t("অপেক্ষা করুন..."));

    const { error } = await supabase.from("applications").insert({
      job_id: jobId,
      worker_id: profile.id,
      worker_name: profile.name,
      worker_phone: profile.phone,
    });

    if (error) {
      setKind("error");
      setMessage(
        error.code === "23505"
          ? t("আপনি আগেই আবেদন করেছেন।")
          : t("সমস্যা:") + " " + error.message
      );
      return;
    }

    setKind("success");
    setMessage(t("আবেদন জমা হয়েছে। নিয়োগদাতা এখন আপনাকে দেখতে পাবেন।"));
    router.refresh();
  }

  return (
    <>
      <button type="button" className="btn btn-main btn-wide" onClick={handleClick}>
        {t("এই কাজে আবেদন করুন")}
      </button>

      {message && (
        <div className={"msg " + kind} style={{ display: "block" }}>
          {message}
        </div>
      )}
    </>
  );
}
