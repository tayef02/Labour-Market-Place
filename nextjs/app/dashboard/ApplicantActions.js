"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { browserClient } from "../lib/supabase-client";

export default function ApplicantActions({ id }) {
  const [message, setMessage] = useState("");

  const router = useRouter();
  const supabase = browserClient();

  async function decide(newStatus) {
    setMessage("অপেক্ষা করুন...");

    const { error } = await supabase
      .from("applications")
      .update({ status: newStatus })
      .eq("id", id);

    if (error) {
      setMessage("সমস্যা: " + error.message);
      return;
    }

    router.refresh();
  }

  return (
    <div className="mini-end">
      <button
        type="button"
        className="btn-small"
        onClick={() => decide("accepted")}
      >
        নেব
      </button>

      <button
        type="button"
        className="btn btn-line btn-small"
        onClick={() => decide("rejected")}
      >
        নেব না
      </button>

      <span className="dim">{message}</span>
    </div>
  );
}
