"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { browserClient } from "../lib/supabase-client";
import { useT } from "../components/LangProvider";

export default function BlockUser({ id, active }) {
  const [message, setMessage] = useState("");

  const t = useT();
  const router = useRouter();
  const supabase = browserClient();

  async function handleClick() {
    setMessage("...");

    const { error } = await supabase
      .from("profiles")
      .update({ is_active: !active })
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
      <button type="button" className="btn-small" onClick={handleClick}>
        {active ? t("ব্লক করুন") : t("খুলে দিন")}
      </button>
      <span className="dim"> {message}</span>
    </>
  );
}
