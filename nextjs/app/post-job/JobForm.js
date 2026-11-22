"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { browserClient } from "../lib/supabase-client";
import LocationPicker from "../components/LocationPicker";
import { tradeList } from "../lib/icons";

export default function JobForm({ profile }) {
  const [form, setForm] = useState({
    title: "",
    job_type: "Mason",
    wage: "",
    workers_needed: "1",
    duration: "",
    start_date: "",
    division: profile.division || "",
    district: profile.district || "",
    upazila: profile.upazila || "",
    union_name: "",
    address: "",
    details: "",
    contact_phone: profile.phone || "",
  });

  const [message, setMessage] = useState("");
  const [kind, setKind] = useState("");

  const router = useRouter();
  const supabase = browserClient();

  function change(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setKind("");
    setMessage("অপেক্ষা করুন...");

    const { error } = await supabase.from("jobs").insert({
      ...form,
      wage: Number(form.wage),
      workers_needed: Number(form.workers_needed),
      status: "open",
      client_id: profile.id,
      client_name: profile.name,
    });

    if (error) {
      setKind("error");
      setMessage("কাজটি পোস্ট হয়নি: " + error.message);
      return;
    }

    router.push("/jobs");
    router.refresh();
  }

  return (
    <section className="signin">
      <div className="narrow" style={{ maxWidth: "620px" }}>
        <div className="panel">
          <h2>কাজ পোস্ট করুন</h2>
          <p className="note">
            কাজটা কী, কোথায়, আর দৈনিক কত মজুরি — এটুকু লিখলেই শ্রমিকরা দেখতে
            পাবেন।
          </p>

          {message && (
            <div className={"msg " + kind} style={{ display: "block" }}>
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ marginTop: "20px" }}>
            <div className="field">
              <label htmlFor="title">কাজের শিরোনাম</label>
              <input
                type="text"
                id="title"
                name="title"
                placeholder="যেমন: সীমানা দেয়ালের জন্য দুজন রাজমিস্ত্রি"
                value={form.title}
                onChange={change}
                required
              />
            </div>

            <div className="two">
              <div className="field">
                <label htmlFor="job_type">কোন কাজ</label>
                <select
                  id="job_type"
                  name="job_type"
                  value={form.job_type}
                  onChange={change}
                >
                  {tradeList.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label htmlFor="wage">দৈনিক মজুরি (টাকা)</label>
                <input
                  type="number"
                  id="wage"
                  name="wage"
                  placeholder="950"
                  value={form.wage}
                  onChange={change}
                  required
                />
              </div>
            </div>

            <div className="two">
              <div className="field">
                <label htmlFor="workers_needed">কতজন লাগবে</label>
                <input
                  type="number"
                  id="workers_needed"
                  name="workers_needed"
                  value={form.workers_needed}
                  onChange={change}
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="duration">কত দিনের কাজ</label>
                <input
                  type="text"
                  id="duration"
                  name="duration"
                  placeholder="৬ দিন"
                  value={form.duration}
                  onChange={change}
                />
              </div>
            </div>

            <div className="field">
              <label htmlFor="start_date">শুরুর তারিখ</label>
              <input
                type="date"
                id="start_date"
                name="start_date"
                value={form.start_date}
                onChange={change}
              />
            </div>

            <LocationPicker form={form} setForm={setForm} />

            <div className="field">
              <label htmlFor="union_name">ইউনিয়ন বা ওয়ার্ড</label>
              <input
                type="text"
                id="union_name"
                name="union_name"
                value={form.union_name}
                onChange={change}
              />
            </div>

            <div className="field">
              <label htmlFor="address">ঠিকানা</label>
              <input
                type="text"
                id="address"
                name="address"
                placeholder="গ্রাম, রাস্তা, বাড়ির নম্বর বা পরিচিত কিছু"
                value={form.address}
                onChange={change}
              />
            </div>

            <div className="field">
              <label htmlFor="details">বিস্তারিত</label>
              <textarea
                id="details"
                name="details"
                rows="4"
                placeholder="কখন শুরু, খাওয়ার ব্যবস্থা আছে কিনা, মালামাল কে দেবে"
                value={form.details}
                onChange={change}
              ></textarea>
            </div>

            <div className="field">
              <label htmlFor="contact_phone">যোগাযোগের ফোন</label>
              <input
                type="tel"
                id="contact_phone"
                name="contact_phone"
                value={form.contact_phone}
                onChange={change}
                required
              />
            </div>

            <button type="submit" className="btn btn-main btn-wide">
              কাজটি পোস্ট করুন
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
