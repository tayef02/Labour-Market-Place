"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { browserClient } from "../lib/supabase-client";

export default function Login() {
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [kind, setKind] = useState("");

  const router = useRouter();
  const supabase = browserClient();

  async function handleSubmit(event) {
    event.preventDefault();
    setKind("");
    setMessage("অপেক্ষা করুন...");

    const { error } = await supabase.auth.signInWithPassword({
      email: phone + "@labourmarket.com",
      password: password,
    });

    if (error) {
      setKind("error");
      setMessage("ফোন নম্বর বা পাসওয়ার্ড ভুল।");
      return;
    }

    router.push("/");
    router.refresh();
  }

  return (
    <section className="signin">
      <div className="narrow">
        <div className="panel">
          <h2>লগইন</h2>
          <p className="note">ফোন নম্বর আর পাসওয়ার্ড দিন।</p>

          {message && (
            <div className={"msg " + kind} style={{ display: "block" }}>
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ marginTop: "18px" }}>
            <div className="field">
              <label htmlFor="phone">ফোন নম্বর</label>
              <input
                type="tel"
                id="phone"
                placeholder="01XXXXXXXXX"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="password">পাসওয়ার্ড</label>
              <input
                type="password"
                id="password"
                placeholder="আপনার পাসওয়ার্ড"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn-main btn-wide">
              লগইন
            </button>
          </form>
        </div>

        <p className="under">
          অ্যাকাউন্ট নেই? <Link href="/register">নিবন্ধন করুন</Link>
        </p>
      </div>
    </section>
  );
}
