import Link from "next/link";
import { serverClient } from "../lib/supabase-server";
import ComplaintForm from "./ComplaintForm";
import { getT } from "../lib/lang-server";

const statusText = {
  pending: "অপেক্ষমাণ",
  answered: "উত্তর দেওয়া হয়েছে",
  closed: "শেষ",
};

function stampFor(status) {
  if (status === "answered") return "good";
  if (status === "closed") return "off";
  return "wait";
}

export default async function Complaints() {
  const supabase = await serverClient();
  const t = await getT();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  let profile = null;
  let mine = [];

  if (user) {
    const result = await supabase
      .from("profiles")
      .select("id, name, phone")
      .eq("id", user.id)
      .maybeSingle();

    profile = result.data;

    const list = await supabase
      .from("complaints")
      .select("id, subject, status, reply, created_at")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    mine = list.data || [];
  }

  return (
    <>
      <section className="page-top">
        <h1>{t("সহায়তা ও অভিযোগ")}</h1>
        <p>{t("কী সমস্যা হয়েছে লিখুন। একজন সাপোর্ট অ্যাডমিন প্রতিটা পড়েন।")}</p>
      </section>

      <div className="wrap narrow" style={{ maxWidth: "620px" }}>
        {profile ? (
          <ComplaintForm profile={profile} />
        ) : (
          <div className="panel">
            <h2>{t("অভিযোগ পাঠান")}</h2>
            <p className="note">
              <Link href="/login">{t("লগইন করুন")}</Link>
            </p>
          </div>
        )}

        <div className="panel">
          <h2>{t("আমার অভিযোগ")}</h2>

          <div className="scroll" style={{ marginTop: "16px" }}>
            <table>
              <thead>
                <tr>
                  <th>{t("বিষয়")}</th>
                  <th>{t("পাঠানোর দিন")}</th>
                  <th>{t("অবস্থা")}</th>
                  <th>{t("উত্তর")}</th>
                </tr>
              </thead>
              <tbody>
                {!profile && (
                  <tr>
                    <td colSpan="4" className="empty">
                      {t("নিজের অভিযোগ দেখতে লগইন করুন।")}
                    </td>
                  </tr>
                )}

                {profile && mine.length === 0 && (
                  <tr>
                    <td colSpan="4" className="empty">
                      {t("এখনো কিছু পাঠাননি।")}
                    </td>
                  </tr>
                )}

                {mine.map((c) => (
                  <tr key={c.id}>
                    <td>{c.subject}</td>
                    <td>{c.created_at.substring(0, 10)}</td>
                    <td>
                      <span className={"stamp " + stampFor(c.status)}>
                        {t(statusText[c.status] || c.status)}
                      </span>
                    </td>
                    <td>{c.reply || <span className="dim">{t("অপেক্ষায়")}</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}
