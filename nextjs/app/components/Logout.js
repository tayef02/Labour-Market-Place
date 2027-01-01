"use client";

import { useRouter } from "next/navigation";
import { browserClient } from "../lib/supabase-client";
import { useT } from "./LangProvider";

export default function Logout() {
  const t = useT();
  const router = useRouter();
  const supabase = browserClient();

  async function handleClick() {
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  }

  return (
    <button type="button" className="btn btn-line" onClick={handleClick}>
      {t("লগ আউট")}
    </button>
  );
}
