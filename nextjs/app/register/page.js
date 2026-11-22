"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { browserClient } from "../lib/supabase-client";
import LocationPicker from "../components/LocationPicker";
import { tradeList } from "../lib/icons";

export default function Register() {
  const [form, setForm] = useState({
    role: "worker",
    name: "",
    phone: "",
    division: "",
    district: "",
    upazila: "",
    union_name: "",
    exact_location: "",
    skill: "Mason",
    daily_rate: "",
    about: "",
  });

  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [message, setMessage] = useState("");
  const [kind, setKind] = useState("");

  const router = useRouter();
  const supabase = browserClient();

  function change(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  function say(text, type) {
    setMessage(text);
    setKind(type);
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (form.phone.length !== 11) {
      say("ফোন নম্বর ১১ ডিজিটের হতে হবে।", "error");
      return;
    }

    if (password.length < 6) {
      say("পাসওয়ার্ড অন্তত ৬ অক্ষরের হতে হবে।", "error");
      return;
    }

    if (password !== confirm) {
      say("দুইটা পাসওয়ার্ড এক নয়।", "error");
      return;
    }

    say("অপেক্ষা করুন...", "");

    const { error } = await supabase.auth.signUp({
      email: form.phone + "@labourmarket.com",
      password: password,
      options: {
        data: {
          name: form.name,
          phone: form.phone,
          role: form.role,
          division: form.division,
          district: form.district,
          upazila: form.upazila,
          union_name: form.union_name,
          exact_location: form.exact_location,
          skill: form.role === "worker" ? form.skill : null,
          daily_rate:
            form.role === "worker" && form.daily_rate
              ? Number(form.daily_rate)
              : null,
          about: form.role === "worker" ? form.about : null,
        },
      },
    });

    if (error) {
      say("অ্যাকাউন্ট তৈরি হয়নি: " + error.message, "error");
      return;
    }

    say("অ্যাকাউন্ট হয়ে গেছে।", "success");
    router.push("/");
    router.refresh();
  }

  return (
    <section className="signin">
      <div className="narrow" style={{ maxWidth: "560px" }}>
        <div className="panel">
          <h2>অ্যাকাউন্ট খুলুন</h2>
          <p className="note">
            একবার পূরণ করুন। এরপর শুধু ফোন নম্বর দিয়েই লগইন করতে পারবেন।
          </p>

          {message && (
            <div className={"msg " + kind} style={{ display: "block" }}>
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ marginTop: "20px" }}>
            <div className="field">
              <label htmlFor="role">আমি এসেছি</label>
              <select
                id="role"
                name="role"
                value={form.role}
                onChange={change}
              >
                <option value="worker">কাজ করতে। কাজ খুঁজছি।</option>
                <option value="client">শ্রমিক নিতে। লোক দরকার।</option>
              </select>
            </div>

            <div className="field">
              <label htmlFor="name">পুরো নাম</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="আপনার পুরো নাম"
                value={form.name}
                onChange={change}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="phone">ফোন নম্বর</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                placeholder="01XXXXXXXXX"
                value={form.phone}
                onChange={change}
                required
              />
            </div>

            <LocationPicker form={form} setForm={setForm} />

            <div className="two">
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
                <label htmlFor="exact_location">ঠিক কোথায়</label>
                <input
                  type="text"
                  id="exact_location"
                  name="exact_location"
                  placeholder="গ্রাম, রাস্তা বা পরিচিত কিছু"
                  value={form.exact_location}
                  onChange={change}
                />
              </div>
            </div>

            {form.role === "worker" && (
              <>
                <div className="two">
                  <div className="field">
                    <label htmlFor="skill">আপনি কোন কাজ করেন</label>
                    <select
                      id="skill"
                      name="skill"
                      value={form.skill}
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
                    <label htmlFor="daily_rate">দৈনিক কত নেন</label>
                    <input
                      type="number"
                      id="daily_rate"
                      name="daily_rate"
                      placeholder="950"
                      value={form.daily_rate}
                      onChange={change}
                    />
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="about">নিজের সম্পর্কে</label>
                  <textarea
                    id="about"
                    name="about"
                    rows="3"
                    placeholder="কত বছর ধরে কাজ করেন, কী কী পারেন"
                    value={form.about}
                    onChange={change}
                  ></textarea>
                </div>
              </>
            )}

            <div className="two">
              <div className="field">
                <label htmlFor="password">পাসওয়ার্ড</label>
                <input
                  type="password"
                  id="password"
                  placeholder="৬ অক্ষর বা বেশি"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="confirm">আবার লিখুন</label>
                <input
                  type="password"
                  id="confirm"
                  placeholder="একই পাসওয়ার্ড"
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  required
                />
              </div>
            </div>

            <button type="submit" className="btn btn-main btn-wide">
              অ্যাকাউন্ট খুলুন
            </button>
          </form>
        </div>

        <p className="under">
          আগে থেকেই আছে? <Link href="/login">লগইন করুন</Link>
        </p>
      </div>
    </section>
  );
}
