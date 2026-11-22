"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { browserClient } from "../lib/supabase-client";

export default function CloseJob({ id }) {
  const [message, setMessage] = useState("");

  const router = useRouter();
  const supabase = browserClient();

  async function handleClick() {
    setMessage("অপেক্ষা করুন...");

    const { error } = await supabase
      .from("jobs")
      .update({ status: "closed" })
      .eq("id", id);

    if (error) {
      setMessage("সমস্যা: " + error.message);
      return;
    }

    router.refresh();
  }

  return (
    <div className="mini-end">
      <button type="button" className="btn btn-line btn-small" onClick={handleClick}>
        কাজ বন্ধ করুন
      </button>
      <span className="dim">{message}</span>
    </div>
  );
}
