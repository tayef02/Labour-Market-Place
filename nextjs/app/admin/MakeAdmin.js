"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { browserClient } from "../lib/supabase-client";
import { useT } from "../components/LangProvider";

export default function MakeAdmin() {
  const [phone, setPhone] = useState("");
  const [level, setLevel] = useState("support");
  const [message, setMessage] = useState("");
  const [kind, setKind] = useState("");

  const t = useT();
  const router = useRouter();
  const supabase = browserClient();

  async function handleSubmit(event) {
    event.preventDefault();
    setKind("");
    setMessage(t("অপেক্ষা করুন..."));

    const found = await supabase
      .from("profiles")
      .select("id, name")
      .eq("phone", phone)
      .maybeSingle();

    if (!found.data) {
      setKind("error");
      setMessage(t("এই নম্বরে কোনো অ্যাকাউন্ট নেই। আগে নিবন্ধন করতে বলুন।"));
      return;
    }

    const { error } = await supabase
      .from("profiles")
      .update({ role: "admin", admin_level: level })
      .eq("id", found.data.id);

    if (error) {
      setKind("error");
      setMessage(t("বদলানো যায়নি:") + " " + error.message);
      return;
    }

    setKind("success");
    setMessage(found.data.name + " " + t("এখন") + " " + level + " " + t("অ্যাডমিন।"));
    setPhone("");
    router.refresh();
  }

  return (
    <div className="panel">
      <h2>{t("নতুন অ্যাডমিন বানান")}</h2>
      <p className="note">
        {t("যাকে অ্যাডমিন বানাবেন, তাকে আগে সাধারণভাবে নিবন্ধন করতে বলুন। তারপর")}{" "}
        {t("এখানে তার ফোন নম্বর দিন। পাসওয়ার্ড তার নিজের থাকবে, আমি দেখতে পাব না।")}
      </p>

      {message && (
        <div className={"msg " + kind} style={{ display: "block" }}>
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ marginTop: "16px" }}>
        <div className="two">
          <div className="field">
            <label htmlFor="adminPhone">{t("ফোন নম্বর")}</label>
            <input
              type="tel"
              id="adminPhone"
              placeholder="01XXXXXXXXX"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="adminLevel">{t("কোন স্তর")}</label>
            <select
              id="adminLevel"
              value={level}
              onChange={(e) => setLevel(e.target.value)}
            >
              <option value="support">{t("সাপোর্ট — শুধু অভিযোগ")}</option>
              <option value="moderator">{t("মডারেটর — ব্যবহারকারী আর কাজ")}</option>
              <option value="super">{t("সুপার — সব কিছু")}</option>
            </select>
          </div>
        </div>

        <button type="submit" className="btn btn-main">
          {t("অ্যাডমিন বানান")}
        </button>
      </form>
    </div>
  );
}
