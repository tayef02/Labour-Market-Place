import Link from "next/link";
import { serverClient } from "../lib/supabase-server";
import { Icon, StarBar, averageStars, money, area } from "../lib/icons";
import { getT } from "../lib/lang-server";

const statusText = {
  pending: "অপেক্ষমাণ",
  accepted: "গৃহীত",
  rejected: "বাতিল",
};

export default async function WorkerDashboard({ profile }) {
  const supabase = await serverClient();
  const t = await getT();

  const { data: applications } = await supabase
    .from("applications")
    .select("id, status, jobs(id, title, wage, job_type, district, upazila)")
    .eq("worker_id", profile.id)
    .order("created_at", { ascending: false });

  const { data: stars } = await supabase
    .from("ratings")
    .select("worker_id, stars")
    .eq("worker_id", profile.id);

  const scores = averageStars(stars);

  const rows = applications || [];
  const waiting = rows.filter((a) => a.status === "pending");
  const taken = rows.filter((a) => a.status === "accepted");
  const refused = rows.filter((a) => a.status === "rejected");

  function Mini({ a }) {
    return (
      <div className="mini" key={a.id}>
        <div className="mini-top">
          <Icon name={a.jobs.job_type} size={18} color="#1B5CFF" />
          <Link href={`/jobs/${a.jobs.id}`}>
            <b>{a.jobs.title}</b>
          </Link>
        </div>
        <span className="mini-sub">{area(a.jobs)}</span>
        <div className="mini-end">
          <span className="num">{money(a.jobs.wage)}</span>
        </div>
      </div>
    );
  }

  return (
    <>
      <section className="profile-bar">
        <div className="profile-inner">
          <div className="face">
            <Icon name="worker" size={34} color="#ffffff" />
          </div>

          <div className="who">
            <b>{profile.name}</b>
            <span>{t("শ্রমিক")}</span>
          </div>

          <div className="who-stats">
            <div>
              <b className="hot">{rows.length}</b>
              <span>{t("মোট আবেদন")}</span>
            </div>
            <div>
              <b>{waiting.length}</b>
              <span>{t("অপেক্ষমাণ")}</span>
            </div>
            <div>
              <b>{taken.length}</b>
              <span>{t("গৃহীত")}</span>
            </div>
            <div>
              <b>{refused.length}</b>
              <span>{t("বাতিল")}</span>
            </div>
            <div>
              <b>
                <StarBar score={scores[profile.id]} />
              </b>
              <span>{t("আমার রেটিং")}</span>
            </div>
          </div>
        </div>
      </section>

      <div className="wrap">
        <div className="market-head">
          <div>
            <h2 className="title" style={{ marginBottom: 0 }}>
              {t("আমার আবেদন")}
            </h2>
            <p className="note">{t("কোন কাজে আবেদন করেছেন, কী অবস্থা")}</p>
          </div>
          <Link href="/jobs">{t("নতুন কাজ খুঁজুন")}</Link>
        </div>

        <div className="pipe">
          <div className="lane">
            <div className="lane-top">
              <b>{t("অপেক্ষমাণ")}</b>
              <span>{waiting.length}</span>
            </div>
            <div className="lane-body">
              {waiting.length === 0 ? (
                <p className="empty">{t("কিছু নেই।")}</p>
              ) : (
                waiting.map((a) => <Mini a={a} key={a.id} />)
              )}
            </div>
          </div>

          <div className="lane">
            <div className="lane-top">
              <b>{t("গৃহীত")}</b>
              <span>{taken.length}</span>
            </div>
            <div className="lane-body">
              {taken.length === 0 ? (
                <p className="empty">{t("কিছু নেই।")}</p>
              ) : (
                taken.map((a) => <Mini a={a} key={a.id} />)
              )}
            </div>
          </div>

          <div className="lane">
            <div className="lane-top">
              <b>{t("বাতিল")}</b>
              <span>{refused.length}</span>
            </div>
            <div className="lane-body">
              {refused.length === 0 ? (
                <p className="empty">{t("কিছু নেই।")}</p>
              ) : (
                refused.map((a) => <Mini a={a} key={a.id} />)
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
