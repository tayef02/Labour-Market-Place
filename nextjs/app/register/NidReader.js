"use client";

import { useState } from "react";
import { useT } from "../components/LangProvider";

const nidHook = process.env.NEXT_PUBLIC_NID_HOOK || "";

export default function NidReader({ form, setForm }) {
  const [front, setFront] = useState(null);
  const [back, setBack] = useState(null);
  const [frontShot, setFrontShot] = useState("");
  const [backShot, setBackShot] = useState("");
  const [message, setMessage] = useState("");
  const [mood, setMood] = useState("");
  const [busy, setBusy] = useState(false);

  const t = useT();

  function say(nextMood, text) {
    setMood(nextMood);
    setMessage(text);
  }

  function pick(which, event) {
    var file = event.target.files[0];

    if (file == null) {
      return;
    }

    if (which === "front") {
      setFront(file);
    } else {
      setBack(file);
    }

    var reader = new FileReader();

    reader.onload = function (e) {
      if (which === "front") {
        setFrontShot(e.target.result);
      } else {
        setBackShot(e.target.result);
      }
    };

    reader.readAsDataURL(file);

    say("say", t("ছবি পেয়েছি। দুই পিঠ দেওয়া হলে নিচের বাটনে চাপ দিন।"));
  }

  function fillFromNid(card) {
    var next = { ...form };
    var written = 0;

    var pairs = [
      ["name", card.name],
      ["nid", card.nid],
      ["division", card.division],
      ["district", card.district],
      ["upazila", card.upazila],
      ["union_name", card.union],
      ["exact_location", card.address],
    ];

    for (var i = 0; i < pairs.length; i++) {
      var key = pairs[i][0];
      var value = pairs[i][1];

      if (value == null || value === "") {
        continue;
      }

      next[key] = String(value);
      written = written + 1;
    }

    if (written > 0) {
      setForm(next);
    }

    return written;
  }

  async function readNid() {
    if (front == null || back == null) {
      say("bad", t("কার্ডের দুই পিঠের ছবিই দিতে হবে।"));
      return;
    }

    if (nidHook === "") {
      say("bad", t("NID পড়ার সংযোগ দেওয়া হয়নি।"));
      return;
    }

    setBusy(true);
    say("hear", t("কার্ড পড়ছি, একটু সময় লাগবে..."));

    var body = new FormData();

    body.append("front", front);
    body.append("back", back);

    try {
      var answer = await fetch(nidHook, { method: "POST", body: body });
      var card = await answer.json();

      var written = fillFromNid(card);

      if (written === 0) {
        say("bad", t("কার্ডের লেখা পড়া গেল না। আলো ভালো জায়গায় আবার ছবি তুলুন।"));
      } else {
        say("good", written + " " + t("টি ঘর ভরা হয়েছে। দেখে নিন, ভুল থাকলে ঠিক করে দিন।"));
      }
    } catch (problem) {
      say("bad", t("সংযোগ পাওয়া গেল না। ইন্টারনেট দেখে আবার চেষ্টা করুন।"));
    }

    setBusy(false);
  }

  return (
    <div className="nid-box">
      <h3>{t("অথবা NID কার্ড দেখান")}</h3>
      <p className="note">
        {t("দুই পিঠের ছবি তুলুন। নাম আর ঠিকানা নিজে নিজে ফর্মে বসে যাবে।")}
      </p>

      <div className="shots">
        <label className="shot">
          {frontShot ? <img src={frontShot} alt="" /> : <span>{t("সামনের পিঠ")}</span>}
          <input
            type="file"
            accept="image/*"
            onChange={(e) => pick("front", e)}
          />
        </label>

        <label className="shot">
          {backShot ? <img src={backShot} alt="" /> : <span>{t("পেছনের পিঠ")}</span>}
          <input
            type="file"
            accept="image/*"
            onChange={(e) => pick("back", e)}
          />
        </label>
      </div>

      <button
        type="button"
        className="btn btn-line"
        onClick={readNid}
        disabled={busy}
      >
        {t("কার্ড পড়ুন")}
      </button>

      {message && <div className={"vstat " + mood}>{message}</div>}
    </div>
  );
}
