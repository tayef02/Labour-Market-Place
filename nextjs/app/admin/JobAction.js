"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { browserClient } from "../lib/supabase-client";
import { useT } from "../components/LangProvider";

export default function JobAction({ id, status }) {
  const [message, setMessage] = useState("");

  const t = useT();
  const router = useRouter();
  const supabase = browserClient();

  async function setStatus(next) {
    setMessage("...");

    const { error } = await supabase
      .from("jobs")
      .update({ status: next })
      .eq("id", id);

    if (error) {
      setMessage(error.message);
      return;
    }

    setMessage("");
    router.refresh();
  }

  return (
    <>
      {status === "pending" && (
        <button
          type="button"
          className="btn-small"
          onClick={() => setStatus("open")}
        >
          {t("অনুমোদন")}
        </button>
      )}

      {status === "open" && (
        <button
          type="button"
          className="btn btn-line btn-small"
          onClick={() => setStatus("closed")}
        >
          {t("বন্ধ করুন")}
        </button>
      )}

      {status === "closed" && <span className="dim">{t("শেষ")}</span>}

      <span className="dim"> {message}</span>
    </>
  );
}
