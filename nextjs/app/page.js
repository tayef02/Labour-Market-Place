import Link from "next/link";
import { supabase } from "./lib/supabase";
import { Icon, tradeList, money, area } from "./lib/icons";
import { getT } from "./lib/lang-server";

async function countRows(table, column, value) {
  const result = await supabase
    .from(table)
    .select("id", { count: "exact", head: true })
    .eq(column, value);

  return result.count || 0;
}

export default async function Home() {
  const t = await getT();
  const workers = await countRows("profiles", "role", "worker");
  const clients = await countRows("profiles", "role", "client");
  const openJobs = await countRows("jobs", "status", "open");
  const doneJobs = await countRows("jobs", "status", "closed");

  const { data: board } = await supabase
    .from("jobs")
    .select("id, title, job_type, wage, workers_needed, district, upazila")
    .eq("status", "open")
    .order("created_at", { ascending: false })
    .limit(5);

  const { data: all } = await supabase.from("jobs").select("job_type, wage");

  const totals = {};

  if (all) {
    for (const row of all) {
      if (!totals[row.job_type]) {
        totals[row.job_type] = { sum: 0, count: 0 };
      }
      totals[row.job_type].sum += row.wage;
      totals[row.job_type].count += 1;
    }
  }

  return (
    <>
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-words">
            <p className="kicker">
              {openJobs} {t("টি কাজ এখন খোলা")}
            </p>

            <h1>
              {t("আজ কাজ আছে।")}
              <br />
              <em>{t("মজুরিও আগেই ঠিক করা।")}</em>
            </h1>

            <p className="hero-sub">
              {t("নিয়োগদাতা কাজ আর দৈনিক মজুরি লিখে দেন। শ্রমিক দেখে, আবেদন করে,")}{" "}
              {t("ফোনে কথা বলে। মাঝখানে কেউ মজুরির ভাগ নেয় না।")}
            </p>

            <div className="hero-go">
              <Link href="/jobs" className="go-one">
                <span>
                  <Icon name="worker" size={40} color="#1B5CFF" />
                </span>
                <span>
                  <b>{t("আমি কাজ খুঁজছি")}</b>
                  <span>{t("কোথায় কাজ আছে, কত মজুরি")}</span>
                </span>
              </Link>

              <Link href="/post-job" className="go-one">
                <span>
                  <Icon name="boss" size={40} color="#1B5CFF" />
                </span>
                <span>
                  <b>{t("আমার শ্রমিক দরকার")}</b>
                  <span>{t("কাজ পোস্ট করুন")}</span>
                </span>
              </Link>
            </div>
          </div>

          <div className="hero-art">
            <img src="/site-art.svg" alt="" />
          </div>
        </div>
      </section>

      <div className="wrap">
        <div className="market-head">
          <div>
            <h2 className="title" style={{ marginBottom: 0 }}>
              {t("আজকের বাজার")}
            </h2>
            <p className="note">{t("এখন যে কাজগুলো খোলা আছে")}</p>
          </div>
          <Link href="/jobs">{t("সব কাজ দেখুন")}</Link>
        </div>

        <div className="market">
          {(!board || board.length === 0) && (
            <p className="loading" style={{ padding: "18px 20px" }}>
              {t("এখন কোনো খোলা কাজ নেই।")}
            </p>
          )}

          {board &&
            board.map((j) => (
              <div className="market-row" key={j.id}>
                <Icon name={j.job_type} size={38} color="#1B5CFF" />

                <div className="who-job">
                  <b>
                    {j.job_type} &middot; {j.workers_needed || 1} {t("জন")}
                  </b>
                  <span>{area(j)}</span>
                </div>

                <div className="rate">{money(j.wage)}</div>

                <Link href={`/jobs/${j.id}`} className="btn-small">
                  {t("দেখুন")}
                </Link>
              </div>
            ))}
        </div>

        <h2 className="title" style={{ marginTop: "38px" }}>
          {t("কোন কাজ খুঁজছেন?")}
        </h2>

        <div className="trade-grid">
          {tradeList.slice(0, 5).map((trade) => (
            <Link className="trade-btn" href={`/jobs?trade=${trade}`} key={trade}>
              <Icon name={trade} size={34} color="#1B5CFF" />
              <b>{trade}</b>
              <span>
                {totals[trade]
                  ? money(Math.round(totals[trade].sum / totals[trade].count)) +
                    " " + t("গড়")
                  : ""}
              </span>
            </Link>
          ))}
        </div>

        <h2 className="title" style={{ marginTop: "38px" }}>
          {t("আজকের হিসাব")}
        </h2>

        <div className="tiles">
          <div className="tile">
            <b>{workers}</b>
            <span>{t("নিবন্ধিত শ্রমিক")}</span>
          </div>
          <div className="tile">
            <b>{clients}</b>
            <span>{t("নিয়োগদাতা")}</span>
          </div>
          <div className="tile">
            <b>{openJobs}</b>
            <span>{t("এখন খোলা কাজ")}</span>
          </div>
          <div className="tile">
            <b>{doneJobs}</b>
            <span>{t("শেষ হওয়া কাজ")}</span>
          </div>
        </div>

        <h2 className="title" style={{ marginTop: "38px" }}>
          {t("কীভাবে কাজ করে")}
        </h2>

        <div className="steps">
          <div className="step">
            <h3>{t("অ্যাকাউন্ট খুলুন")}</h3>
            <p>{t("শ্রমিক হিসেবে, নয়তো নিয়োগদাতা হিসেবে নাম লেখান।")}</p>
          </div>
          <div className="step">
            <h3>{t("পোস্ট করুন বা আবেদন করুন")}</h3>
            <p>{t("নিয়োগদাতা কাজ আর মজুরি লেখেন। শ্রমিক পছন্দমতো আবেদন করে।")}</p>
          </div>
          <div className="step">
            <h3>{t("রাজি হয়ে কাজ শুরু")}</h3>
            <p>{t("নিয়োগদাতা শ্রমিক বেছে নেন, ফোনে কথা হয়, কাজ শুরু।")}</p>
          </div>
          <div className="step">
            <h3>{t("একে অপরকে রেটিং")}</h3>
            <p>{t("কাজ শেষে রেটিং দেওয়া হয়, ভালো কাজের লোক আলাদা করে চেনা যায়।")}</p>
          </div>
        </div>
      </div>
    </>
  );
}
