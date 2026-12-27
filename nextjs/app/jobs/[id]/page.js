import Link from "next/link";
import { serverClient } from "../../lib/supabase-server";
import { Icon, money, area } from "../../lib/icons";
import ApplyButton from "./ApplyButton";
import { getT } from "../../lib/lang-server";

const statusText = {
  open: "খোলা",
  pending: "অপেক্ষমাণ",
  closed: "শেষ",
};

function stampFor(status) {
  if (status === "open") return "good";
  if (status === "closed") return "off";
  return "wait";
}

function Line({ label, value }) {
  return (
    <div>
      <span>{label}</span>
      <b>{value}</b>
    </div>
  );
}

export default async function JobDetail({ params }) {
  const { id } = await params;
  const supabase = await serverClient();
  const t = await getT();

  const { data: j } = await supabase
    .from("jobs")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (!j) {
    return (
      <div className="wrap">
        <p className="empty">{t("এই কাজটি পাওয়া যায়নি।")}</p>
      </div>
    );
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  let profile = null;

  if (user) {
    const result = await supabase
      .from("profiles")
      .select("id, name, phone, role")
      .eq("id", user.id)
      .maybeSingle();

    profile = result.data;
  }

  return (
    <div className="wrap">
      <div className="slip">
        <div className="slip-top">
          <span>{t("কাজের চিঠি")}</span>
          <span className="num">
            {t("নং")} {j.id}
          </span>
        </div>

        <div className="slip-head">
          <span className="slip-icon">
            <Icon name={j.job_type} size={46} color="#1B5CFF" />
          </span>
          <div>
            <h1>{j.title}</h1>
            <p>
              {j.job_type} {t("দরকার")} &middot;{" "}
              <span className={"stamp " + stampFor(j.status)}>
                {t(statusText[j.status] || j.status)}
              </span>
            </p>
          </div>
        </div>

        <div className="tear"></div>

        <div className="slip-wage">
          <div>
            <b className="num">{money(j.wage)}</b>
            <span>{t("প্রতিদিন, জনপ্রতি")}</span>
          </div>
          <div>
            <b className="num">{j.workers_needed || 1}</b>
            <span>{t("কতজন লাগবে")}</span>
          </div>
          <div>
            <b className="num">{j.duration || "-"}</b>
            <span>{t("কত দিনের কাজ")}</span>
          </div>
        </div>

        <div className="tear"></div>

        <div className="docket">
          <Line label={t("শুরু")} value={j.start_date || "-"} />
          <Line label={t("বিভাগ")} value={j.division || "-"} />
          <Line label={t("এলাকা")} value={area(j)} />
          <Line label={t("ইউনিয়ন বা ওয়ার্ড")} value={j.union_name || "-"} />
          <Line label={t("ঠিকানা")} value={j.address || "-"} />
          <Line label={t("পোস্ট করেছেন")} value={j.client_name || "-"} />
          <Line label={t("ফোন")} value={j.contact_phone || "-"} />
        </div>

        {j.details && <p className="slip-note">{j.details}</p>}

        <div className="slip-foot">
          {j.status !== "open" && (
            <p className="note">{t("এই কাজটি খোলা নেই, তাই আবেদন করা যাবে না।")}</p>
          )}

          {j.status === "open" && profile && profile.role === "worker" && (
            <ApplyButton jobId={j.id} profile={profile} />
          )}

          {j.status === "open" && profile && profile.role === "client" && (
            <p className="note">{t("নিয়োগদাতা হিসেবে আবেদন করা যায় না।")}</p>
          )}

          {j.status === "open" && !user && (
            <p className="note">
              <Link href="/login">{t("আবেদন করতে লগইন করুন")}</Link>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
