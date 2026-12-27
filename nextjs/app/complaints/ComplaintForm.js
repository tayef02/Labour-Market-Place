"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { browserClient } from "../lib/supabase-client";
import { useT } from "../components/LangProvider";

export default function ComplaintForm({ profile }) {
  const [subject, setSubject] = useState("");
  const [details, setDetails] = useState("");
  const [message, setMessage] = useState("");
  const [kind, setKind] = useState("");

  const t = useT();
  const router = useRouter();
  const supabase = browserClient();

  async function handleSubmit(event) {
    event.preventDefault();
    setKind("");
    setMessage(t("অপেক্ষা করুন..."));

    const { error } = await supabase.from("complaints").insert({
      user_id: profile.id,
      user_name: profile.name,
      user_phone: profile.phone,
      subject: subject,
      details: details,
    });

    if (error) {
      setKind("error");
      setMessage(t("পাঠানো যায়নি:") + " " + error.message);
      return;
    }

    setKind("success");
    setMessage(t("পাঠানো হয়েছে। সাপোর্ট শিগগিরই দেখবে।"));
    setSubject("");
    setDetails("");
    router.refresh();
  }

  return (
    <div className="panel">
      <h2>{t("অভিযোগ পাঠান")}</h2>

      {message && (
        <div className={"msg " + kind} style={{ display: "block" }}>
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ marginTop: "18px" }}>
        <div className="field">
          <label htmlFor="subject">{t("কী নিয়ে")}</label>
          <input
            type="text"
            id="subject"
            placeholder={t("নিয়োগদাতা কথামতো মজুরি দেননি")}
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="details">{t("বিস্তারিত লিখুন")}</label>
          <textarea
            id="details"
            rows="4"
            placeholder={t("তারিখ, জায়গা, অন্য পক্ষের নাম")}
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            required
          ></textarea>
        </div>

        <button type="submit" className="btn btn-main">
          {t("পাঠান")}
        </button>
      </form>
    </div>
  );
}
