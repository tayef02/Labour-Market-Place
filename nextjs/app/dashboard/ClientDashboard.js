import Link from "next/link";
import { serverClient } from "../lib/supabase-server";
import { Icon, money, area } from "../lib/icons";
import ApplicantActions from "./ApplicantActions";
import CloseJob from "./CloseJob";
import RateWorker from "./RateWorker";
import { getT } from "../lib/lang-server";

export default async function ClientDashboard({ profile }) {
  const supabase = await serverClient();
  const t = await getT();

  const { data: jobs } = await supabase
    .from("jobs")
    .select("id, title, job_type, wage, status, district, upazila")
    .eq("client_id", profile.id)
    .order("created_at", { ascending: false });

  const { data: applications } = await supabase
    .from("applications")
    .select(
      "id, worker_id, worker_name, worker_phone, status, jobs!inner(id, title, client_id, status)"
    )
    .eq("jobs.client_id", profile.id)
    .order("created_at", { ascending: false });

  const { data: given } = await supabase
    .from("ratings")
    .select("job_id, worker_id")
    .eq("client_id", profile.id);

  const myJobs = jobs || [];
  const rows = applications || [];

  const rated = {};

  for (const r of given || []) {
    rated[r.job_id + "-" + r.worker_id] = true;
  }

  const waiting = rows.filter((a) => a.status === "pending");
  const hired = rows.filter(
    (a) => a.status === "accepted" && a.jobs.status !== "closed"
  );
  const toRate = rows.filter(
    (a) =>
      a.status === "accepted" &&
      a.jobs.status === "closed" &&
      !rated[a.jobs.id + "-" + a.worker_id]
  );

  return (
    <>
      <section className="profile-bar">
        <div className="profile-inner">
          <div className="face">
            <Icon name="boss" size={34} color="#ffffff" />
          </div>

          <div className="who">
            <b>{profile.name}</b>
            <span>{t("নিয়োগদাতা")}</span>
          </div>

          <div className="who-stats">
            <div>
              <b className="hot">{myJobs.length}</b>
              <span>{t("পোস্ট করা কাজ")}</span>
            </div>
            <div>
              <b>{waiting.length}</b>
              <span>{t("সিদ্ধান্ত বাকি")}</span>
            </div>
            <div>
              <b>{hired.length}</b>
              <span>{t("চলমান")}</span>
            </div>
            <div>
              <b>{toRate.length}</b>
              <span>{t("রেটিং বাকি")}</span>
            </div>
          </div>
        </div>
      </section>

      <div className="wrap">
        <div className="market-head">
          <div>
            <h2 className="title" style={{ marginBottom: 0 }}>
              {t("আমার কাজ")}
            </h2>
            <p className="note">{t("যা পোস্ট করেছেন আর কারা আবেদন করেছেন")}</p>
          </div>
          <Link href="/post-job" className="btn btn-main">
            {t("নতুন কাজ পোস্ট করুন")}
          </Link>
        </div>

        <div className="pipe">
          <div className="lane">
            <div className="lane-top">
              <b>{t("পোস্ট করা কাজ")}</b>
              <span>{myJobs.length}</span>
            </div>
            <div className="lane-body">
              {myJobs.length === 0 ? (
                <p className="empty">{t("এখনো কিছু পোস্ট করেননি।")}</p>
              ) : (
                myJobs.map((j) => (
                  <div className="mini" key={j.id}>
                    <div className="mini-top">
                      <Icon name={j.job_type} size={18} color="#1B5CFF" />
                      <Link href={`/jobs/${j.id}`}>
                        <b>{j.title}</b>
                      </Link>
                    </div>
                    <span className="mini-sub">{area(j)}</span>
                    <div className="mini-end">
                      <span className="num">{money(j.wage)}</span>
                      {j.status === "closed" && (
                        <span className="stamp off">{t("শেষ")}</span>
                      )}
                    </div>
                    {j.status === "open" && <CloseJob id={j.id} />}
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="lane">
            <div className="lane-top">
              <b>{t("সিদ্ধান্ত বাকি")}</b>
              <span>{waiting.length}</span>
            </div>
            <div className="lane-body">
              {waiting.length === 0 ? (
                <p className="empty">{t("এখনো কেউ আবেদন করেনি।")}</p>
              ) : (
                waiting.map((a) => (
                  <div className="mini" key={a.id}>
                    <div className="mini-top">
                      <b>{a.worker_name}</b>
                    </div>
                    <span className="mini-sub">{a.jobs.title}</span>
                    <span className="mini-sub">{a.worker_phone}</span>
                    <ApplicantActions id={a.id} />
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="lane">
            <div className="lane-top">
              <b>{t("চলমান")}</b>
              <span>{hired.length}</span>
            </div>
            <div className="lane-body">
              {hired.length === 0 ? (
                <p className="empty">{t("কিছু নেই।")}</p>
              ) : (
                hired.map((a) => (
                  <div className="mini" key={a.id}>
                    <div className="mini-top">
                      <b>{a.worker_name}</b>
                    </div>
                    <span className="mini-sub">{a.jobs.title}</span>
                    <div className="mini-end">
                      <span className="num">{a.worker_phone}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="lane">
            <div className="lane-top">
              <b>{t("রেটিং দিন")}</b>
              <span>{toRate.length}</span>
            </div>
            <div className="lane-body">
              {toRate.length === 0 ? (
                <p className="empty">
                  {t("কাজ বন্ধ করলে এখানে রেটিং দেওয়ার সুযোগ আসবে।")}
                </p>
              ) : (
                toRate.map((a) => (
                  <div className="mini" key={a.id}>
                    <div className="mini-top">
                      <b>{a.worker_name}</b>
                    </div>
                    <span className="mini-sub">{a.jobs.title}</span>
                    <RateWorker
                      jobId={a.jobs.id}
                      workerId={a.worker_id}
                      client={profile}
                    />
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
