"use client";

import { useEffect, useState } from "react";
import { browserClient } from "../lib/supabase-client";
import { useT } from "./LangProvider";

/* What employers in this district actually pay for this trade is
   already sitting in the jobs table, so offer it instead of asking
   the worker to guess. The district is tried first, then the whole
   country, so there is usually something to show.                */

export default function RateHint({ trade, district, onPick }) {
  const [middle, setMiddle] = useState(0);
  const [wide, setWide] = useState(false);

  const t = useT();

  useEffect(() => {
    let alive = true;

    async function look() {
      if (!trade) {
        return;
      }

      const supabase = browserClient();

      async function average(useDistrict) {
        let ask = supabase.from("jobs").select("wage").eq("job_type", trade);

        if (useDistrict && district) {
          ask = ask.eq("district", district);
        }

        const { data } = await ask.limit(300);

        if (!data || data.length === 0) {
          return 0;
        }

        let total = 0;

        for (const row of data) {
          total = total + (row.wage || 0);
        }

        return Math.round(total / data.length / 50) * 50;
      }

      let found = district ? await average(true) : 0;
      let fellBack = false;

      if (found === 0) {
        found = await average(false);
        fellBack = true;
      }

      if (alive) {
        setMiddle(found);
        setWide(fellBack);
      }
    }

    look();

    return () => {
      alive = false;
    };
  }, [trade, district]);

  /* a ladder of amounts in steps of 50, so nobody has to type. When
     no job has been posted for this trade yet there is no average to
     build around, so a plain everyday range is offered instead.    */

  const offers = [];

  if (middle === 0) {
    for (let one = 400; one <= 1000; one = one + 100) {
      offers.push(one);
    }
  } else {
    for (let step = -3; step <= 3; step++) {
      const one = middle + step * 50;

      if (one >= 100) {
        offers.push(one);
      }
    }
  }

  return (
    <div className="rate-hint">
      <p className="note">
        {middle === 0
          ? t("চলতি মজুরি")
          : wide
          ? t("সারা দেশে এই কাজের গড়")
          : t("এই জেলায় এই কাজের গড়")}
      </p>

      <div className="chip-row">
        {offers.map((one) => (
          <button
            type="button"
            key={one}
            className={"chip" + (one === middle ? " on" : "")}
            onClick={() => onPick(String(one))}
          >
            {one}
          </button>
        ))}
      </div>
    </div>
  );
}
