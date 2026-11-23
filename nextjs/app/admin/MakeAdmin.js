"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { browserClient } from "../lib/supabase-client";

export default function MakeAdmin() {
  const [phone, setPhone] = useState("");
  const [level, setLevel] = useState("support");
  const [message, setMessage] = useState("");
  const [kind, setKind] = useState("");

  const router = useRouter();
  const supabase = browserClient();

  async function handleSubmit(event) {
    event.preventDefault();
    setKind("");
    setMessage("অপেক্ষা করুন...");

    const found = await supabase
      .from("profiles")
      .select("id, name")
      .eq("phone", phone)
      .maybeSingle();

    if (!found.data) {
      setKind("error");
      setMessage("এই নম্বরে কোনো অ্যাকাউন্ট নেই। আগে নিবন্ধন করতে বলুন।");
      return;
    }

    const { error } = await supabase
      .from("profiles")
      .update({ role: "admin", admin_level: level })
      .eq("id", found.data.id);

    if (error) {
      setKind("error");
      setMessage("বদলানো যায়নি: " + error.message);
      return;
    }

    setKind("success");
    setMessage(found.data.name + " এখন " + level + " অ্যাডমিন।");
    setPhone("");
    router.refresh();
  }

  return (
    <div className="panel">
      <h2>নতুন অ্যাডমিন বানান</h2>
      <p className="note">
        যাকে অ্যাডমিন বানাবেন, তাকে আগে সাধারণভাবে নিবন্ধন করতে বলুন। তারপর
        এখানে তার ফোন নম্বর দিন। পাসওয়ার্ড তার নিজের থাকবে, আমি দেখতে পাব না।
      </p>

      {message && (
        <div className={"msg " + kind} style={{ display: "block" }}>
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ marginTop: "16px" }}>
        <div className="two">
          <div className="field">
            <label htmlFor="adminPhone">ফোন নম্বর</label>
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
            <label htmlFor="adminLevel">কোন স্তর</label>
            <select
              id="adminLevel"
              value={level}
              onChange={(e) => setLevel(e.target.value)}
            >
              <option value="support">সাপোর্ট — শুধু অভিযোগ</option>
              <option value="moderator">মডারেটর — ব্যবহারকারী আর কাজ</option>
              <option value="super">সুপার — সব কিছু</option>
            </select>
          </div>
        </div>

        <button type="submit" className="btn btn-main">
          অ্যাডমিন বানান
        </button>
      </form>
    </div>
  );
}
