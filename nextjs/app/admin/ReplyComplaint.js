"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { browserClient } from "../lib/supabase-client";

export default function ReplyComplaint({ id, reply }) {
  const [text, setText] = useState(reply || "");
  const [message, setMessage] = useState("");
  const [open, setOpen] = useState(false);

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
        {reply ? <p>{reply}</p> : <span className="dim">উত্তর দেওয়া হয়নি</span>}
        <br />
        <button type="button" className="btn-small" onClick={() => setOpen(true)}>
          {reply ? "বদলান" : "উত্তর দিন"}
        </button>
      </>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="field" style={{ marginBottom: "8px" }}>
        <textarea
          rows="3"
          placeholder="উত্তর লিখুন"
          value={text}
          onChange={(e) => setText(e.target.value)}
          required
        ></textarea>
      </div>

      <button type="submit" className="btn-small">
        পাঠান
      </button>

      <button
        type="button"
        className="btn btn-line btn-small"
        onClick={() => setOpen(false)}
      >
        বাদ
      </button>

      <span className="dim"> {message}</span>
    </form>
  );
}
