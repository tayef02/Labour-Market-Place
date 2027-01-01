"use client";

import { useRouter } from "next/navigation";
import { allDistricts } from "../lib/locations";
import { useT } from "./LangProvider";

export default function DistrictPicker({ basePath, district, trade }) {
  const t = useT();
  const router = useRouter();

  function change(event) {
    const picked = event.target.value;
    const bits = [];

    if (trade) bits.push("trade=" + trade);
    if (picked) bits.push("district=" + picked);

    router.push(bits.length ? basePath + "?" + bits.join("&") : basePath);
  }

  return (
    <div className="field" style={{ marginBottom: 0 }}>
      <label htmlFor="districtPick">{t("জেলা")}</label>
      <select id="districtPick" value={district} onChange={change}>
        <option value="">{t("সব জেলা")}</option>
        {allDistricts.map((d) => (
          <option key={d} value={d}>
            {d}
          </option>
        ))}
      </select>
    </div>
  );
}
