"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { browserClient } from "../lib/supabase-client";
import LocationPicker from "../components/LocationPicker";
import { useT } from "../components/LangProvider";
import TradePicker from "../components/TradePicker";
import AboutChips from "../components/AboutChips";
import RateHint from "../components/RateHint";
import UnionHint from "../components/UnionHint";

export default function ProfileForm({ profile }) {
  const [form, setForm] = useState({
    name: profile.name || "",
    nid: profile.nid || "",
    division: profile.division || "",
    district: profile.district || "",
    upazila: profile.upazila || "",
    union_name: profile.union_name || "",
    exact_location: profile.exact_location || "",
    skill: profile.skill || "Mason",
    daily_rate: profile.daily_rate || "",
    about: profile.about || "",
  });

  const [message, setMessage] = useState("");
  const [kind, setKind] = useState("");

  const t = useT();
  const router = useRouter();
  const supabase = browserClient();

  function change(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setKind("");
    setMessage(t("অপেক্ষা করুন..."));

    const row = {
      name: form.name,
      nid: form.nid,
      division: form.division,
      district: form.district,
      upazila: form.upazila,
      union_name: form.union_name,
      exact_location: form.exact_location,
    };

    if (profile.role === "worker") {
      row.skill = form.skill;
      row.daily_rate = form.daily_rate ? Number(form.daily_rate) : null;
      row.about = form.about;
    }

    const { error } = await supabase
      .from("profiles")
      .update(row)
      .eq("id", profile.id);

    if (error) {
      setKind("error");
      setMessage(t("সংরক্ষণ হয়নি:") + " " + error.message);
      return;
    }

    setKind("success");
    setMessage(t("সংরক্ষণ হয়েছে।"));
    router.refresh();
  }

  return (
    <section className="signin">
      <div className="narrow" style={{ maxWidth: "560px" }}>
        <div className="panel">
          <h2>{t("আমার প্রোফাইল")}</h2>
          <p className="note">{t("নিজের তথ্য বদলান")}</p>

          {message && (
            <div className={"msg " + kind} style={{ display: "block" }}>
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ marginTop: "20px" }}>
            <div className="field">
              <label htmlFor="name">{t("পুরো নাম")}</label>
              <input
                type="text"
                id="name"
                name="name"
                value={form.name}
                onChange={change}
                required
              />
            </div>

            <div className="two">
              <div className="field">
                <label htmlFor="phone">{t("ফোন নম্বর")}</label>
                <input type="tel" id="phone" value={profile.phone} disabled />
                <p className="note">{t("ফোন নম্বর বদলানো যায় না")}</p>
              </div>

              <div className="field">
                <label htmlFor="nid">{t("NID নম্বর")}</label>
                <input
                  type="text"
                  id="nid"
                  name="nid"
                  value={form.nid}
                  onChange={change}
                />
              </div>
            </div>

            <LocationPicker form={form} setForm={setForm} />

            <div className="two">
              <div className="field">
                <label htmlFor="union_name">{t("ইউনিয়ন বা ওয়ার্ড")}</label>
                <input
                  type="text"
                  id="union_name"
                  name="union_name"
                  value={form.union_name}
                  onChange={change}
                />
                <UnionHint
                  upazila={form.upazila}
                  onPick={(one) => setForm({ ...form, union_name: one })}
                />
              </div>

              <div className="field">
                <label htmlFor="exact_location">{t("ঠিক কোথায়")}</label>
                <input
                  type="text"
                  id="exact_location"
                  name="exact_location"
                  placeholder={t("গ্রাম, রাস্তা বা পরিচিত কিছু")}
                  value={form.exact_location}
                  onChange={change}
                />
              </div>
            </div>

            {profile.role === "worker" && (
              <>
                <TradePicker
                  value={form.skill}
                  onPick={(one) => setForm({ ...form, skill: one })}
                />

                <div className="field">
                  <label htmlFor="daily_rate">{t("দৈনিক কত নেন")}</label>
                  <input
                    type="number"
                    id="daily_rate"
                    name="daily_rate"
                    placeholder="950"
                    value={form.daily_rate}
                    onChange={change}
                  />
                  <RateHint
                    trade={form.skill}
                    district={form.district}
                    onPick={(one) => setForm({ ...form, daily_rate: one })}
                  />
                </div>

                <div className="field">
                  <label htmlFor="about">{t("নিজের সম্পর্কে")}</label>
                  <textarea
                    id="about"
                    name="about"
                    rows="3"
                    placeholder={t("কত বছর ধরে কাজ করেন, কী কী পারেন")}
                    value={form.about}
                    onChange={change}
                  ></textarea>
                  <AboutChips
                    value={form.about}
                    onChange={(one) => setForm({ ...form, about: one })}
                  />
                </div>
              </>
            )}

            <button type="submit" className="btn btn-main btn-wide">
              {t("সংরক্ষণ করুন")}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
