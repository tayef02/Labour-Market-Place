import { redirect } from "next/navigation";
import Link from "next/link";
import { serverClient } from "../lib/supabase-server";
import { Icon, money, area } from "../lib/icons";
import BlockUser from "./BlockUser";
import JobAction from "./JobAction";
import ReplyComplaint from "./ReplyComplaint";
import MakeAdmin from "./MakeAdmin";
import { getT } from "../lib/lang-server";

const levelName = {
  super: "সুপার অ্যাডমিন",
  moderator: "মডারেটর",
  support: "সাপোর্ট",
};

const roleName = {
  worker: "শ্রমিক",
  client: "নিয়োগদাতা",
  admin: "অ্যাডমিন",
};

const complaintStatus = {
  pending: "অপেক্ষমাণ",
  answered: "উত্তর দেওয়া হয়েছে",
  closed: "শেষ",
};

export default async function AdminPanel() {
  const supabase = await serverClient();
  const t = await getT();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: me } = await supabase
    .from("profiles")
    .select("id, name, role, admin_level, is_active")
    .eq("id", user.id)
    .maybeSingle();

  if (!me || me.role !== "admin" || !me.is_active) {
    redirect("/");
  }

  const level = me.admin_level || "support";
  const canManage = level === "super" || level === "moderator";
  const canMakeAdmin = level === "super";

  let users = [];
  let jobs = [];

  if (canManage) {
    const u = await supabase
      .from("profiles")
      .select("id, name, phone, role, admin_level, district, is_active")
      .order("created_at", { ascending: false });

    users = u.data || [];

    const j = await supabase
      .from("jobs")
      .select("id, title, job_type, wage, status, district, upazila, client_name")
      .order("created_at", { ascending: false });

    jobs = j.data || [];
  }

  const c = await supabase
    .from("complaints")
    .select("id, user_name, user_phone, subject, details, status, reply, created_at")
    .order("created_at", { ascending: false });

  const complaints = c.data || [];
  const openComplaints = complaints.filter((x) => x.status === "pending");

  return (
    <>
      <section className="profile-bar">
        <div className="profile-inner">
          <div className="face">
            <Icon name="tick" size={34} color="#ffffff" />
          </div>

          <div className="who">
            <b>{me.name}</b>
            <span>{t(levelName[level])}</span>
          </div>

          <div className="who-stats">
            <div>
              <b className="hot">{users.length}</b>
              <span>{t("ব্যবহারকারী")}</span>
            </div>
            <div>
              <b>{jobs.length}</b>
              <span>{t("কাজ")}</span>
            </div>
            <div>
              <b>{complaints.length}</b>
              <span>{t("অভিযোগ")}</span>
            </div>
            <div>
              <b>{openComplaints.length}</b>
              <span>{t("উত্তর বাকি")}</span>
            </div>
          </div>
        </div>
      </section>

      <div className="wrap">
        <div className="panel">
          <h2>{t("আপনি কী কী পারবেন")}</h2>
          <p className="note">
            {t("আপনার স্তর")} <b>{t(levelName[level])}</b>।{" "}
            {t("নিচে শুধু সেই ঘরগুলোই আছে যা")}{" "}
            {t("আপনার জন্য খোলা। বাকিগুলো সার্ভার থেকেই পাঠানো হয়নি।")}
          </p>

          <ul className="facts">
            <li>
              <span>{t("অভিযোগের উত্তর")}</span> {t("সব স্তর")}
            </li>
            <li>
              <span>{t("ব্যবহারকারী ব্লক")}</span> {t("সুপার, মডারেটর")}
            </li>
            <li>
              <span>{t("কাজ অনুমোদন বা বন্ধ")}</span> {t("সুপার, মডারেটর")}
            </li>
            <li>
              <span>{t("নতুন অ্যাডমিন বানানো")}</span> {t("শুধু সুপার")}
            </li>
          </ul>
        </div>

        {canManage && (
          <div className="panel">
            <h2>{t("ব্যবহারকারী")}</h2>

            <div className="scroll">
              <table>
                <thead>
                  <tr>
                    <th>{t("নাম")}</th>
                    <th>{t("ফোন")}</th>
                    <th>{t("ধরন")}</th>
                    <th>{t("জেলা")}</th>
                    <th>{t("অবস্থা")}</th>
                    <th>{t("কাজ")}</th>
                  </tr>
                </thead>
                <tbody>
                  {users.length === 0 && (
                    <tr>
                      <td colSpan="6" className="empty">
                        {t("কেউ নেই।")}
                      </td>
                    </tr>
                  )}

                  {users.map((u) => (
                    <tr key={u.id}>
                      <td>{u.name}</td>
                      <td>{u.phone}</td>
                      <td>
                        {t(roleName[u.role] || u.role)}
                        {u.admin_level ? " (" + t(levelName[u.admin_level]) + ")" : ""}
                      </td>
                      <td>{u.district || "-"}</td>
                      <td>
                        <span className={u.is_active ? "stamp good" : "stamp bad"}>
                          {u.is_active ? t("সচল") : t("ব্লক")}
                        </span>
                      </td>
                      <td>
                        {u.id === me.id ? (
                          <span className="dim">{t("আপনি নিজে")}</span>
                        ) : (
                          <BlockUser id={u.id} active={u.is_active} />
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {canManage && (
          <div className="panel">
            <h2>{t("কাজের পোস্ট")}</h2>

            <div className="scroll">
              <table>
                <thead>
                  <tr>
                    <th>{t("শিরোনাম")}</th>
                    <th>{t("ধরন")}</th>
                    <th>{t("মজুরি")}</th>
                    <th>{t("এলাকা")}</th>
                    <th>{t("পোস্ট করেছেন")}</th>
                    <th>{t("অবস্থা")}</th>
                    <th>{t("কাজ")}</th>
                  </tr>
                </thead>
                <tbody>
                  {jobs.length === 0 && (
                    <tr>
                      <td colSpan="7" className="empty">
                        {t("কিছু নেই।")}
                      </td>
                    </tr>
                  )}

                  {jobs.map((j) => (
                    <tr key={j.id}>
                      <td>
                        <Link href={`/jobs/${j.id}`}>{j.title}</Link>
                      </td>
                      <td>{j.job_type}</td>
                      <td>{money(j.wage)}</td>
                      <td>{area(j)}</td>
                      <td>{j.client_name || "-"}</td>
                      <td>
                        <span
                          className={
                            j.status === "open"
                              ? "stamp good"
                              : j.status === "pending"
                              ? "stamp wait"
                              : "stamp off"
                          }
                        >
                          {j.status}
                        </span>
                      </td>
                      <td>
                        <JobAction id={j.id} status={j.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <div className="panel">
          <h2>{t("অভিযোগ")}</h2>

          <div className="scroll">
            <table>
              <thead>
                <tr>
                  <th>{t("কে")}</th>
                  <th>{t("বিষয়")}</th>
                  <th>{t("বিস্তারিত")}</th>
                  <th>{t("অবস্থা")}</th>
                  <th>{t("উত্তর")}</th>
                </tr>
              </thead>
              <tbody>
                {complaints.length === 0 && (
                  <tr>
                    <td colSpan="5" className="empty">
                      {t("কোনো অভিযোগ নেই।")}
                    </td>
                  </tr>
                )}

                {complaints.map((x) => (
                  <tr key={x.id}>
                    <td>
                      {x.user_name}
                      <br />
                      <span className="dim">{x.user_phone}</span>
                    </td>
                    <td>{x.subject}</td>
                    <td>{x.details}</td>
                    <td>
                      <span
                        className={
                          x.status === "pending" ? "stamp wait" : "stamp good"
                        }
                      >
                        {t(complaintStatus[x.status] || x.status)}
                      </span>
                    </td>
                    <td>
                      <ReplyComplaint id={x.id} reply={x.reply} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {canMakeAdmin && <MakeAdmin />}
      </div>
    </>
  );
}
