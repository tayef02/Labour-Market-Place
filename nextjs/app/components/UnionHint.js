"use client";

import { useEffect, useState } from "react";
import { browserClient } from "../lib/supabase-client";
import { useT } from "./LangProvider";

/* Nobody keeps a list of unions, but the people who registered from
   this upazila before have already typed theirs. Show those, and the
   list fills itself in as the site is used.                        */

export default function UnionHint({ upazila, onPick }) {
  const [names, setNames] = useState([]);

  const t = useT();

  useEffect(() => {
    let alive = true;

    async function look() {
      setNames([]);

      if (!upazila) {
        return;
      }

      const supabase = browserClient();

      const { data } = await supabase
        .from("profiles")
        .select("union_name")
        .eq("upazila", upazila)
        .limit(200);

      if (!data || !alive) {
        return;
      }

      const seen = [];

      for (const row of data) {
        const one = (row.union_name || "").trim();

        if (one !== "" && seen.indexOf(one) === -1) {
          seen.push(one);
        }
      }

      setNames(seen.slice(0, 6));
    }

    look();

    return () => {
      alive = false;
    };
  }, [upazila]);

  if (names.length === 0) {
    return null;
  }

  return (
    <div className="chip-row tight">
      {names.map((one) => (
        <button
          type="button"
          key={one}
          className="chip"
          onClick={() => onPick(one)}
        >
          {one}
        </button>
      ))}
    </div>
  );
}
