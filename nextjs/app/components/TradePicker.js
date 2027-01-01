"use client";

import { Icon, tradeList } from "../lib/icons";
import { useT } from "./LangProvider";
import Speak from "./Speak";

const banglaName = {
  Mason: "রাজমিস্ত্রি",
  Helper: "হেল্পার",
  Electrician: "ইলেকট্রিশিয়ান",
  Plumber: "প্লাম্বার",
  Carpenter: "কাঠমিস্ত্রি",
  Painter: "রংমিস্ত্রি",
  Cleaner: "পরিচ্ছন্নতাকর্মী",
  Cook: "রাঁধুনি",
  Loader: "মালবাহক",
  Driver: "চালক",
};

export default function TradePicker({ value, onPick }) {
  const t = useT();

  return (
    <div className="field">
      <label>
        {t("আপনি কোন কাজ করেন")} <Speak say={t("আপনি কোন কাজ করেন")} />
      </label>

      <div className="trade-grid">
        {tradeList.map((one) => (
          <button
            type="button"
            key={one}
            className={"trade-pick" + (value === one ? " on" : "")}
            onClick={() => onPick(one)}
            aria-pressed={value === one}
          >
            <Icon
              name={one}
              size={34}
              weight={2.1}
              color={value === one ? "#1B5CFF" : "#4A5360"}
            />
            <span>{t(banglaName[one] || one)}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
