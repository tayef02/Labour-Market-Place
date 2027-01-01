import Link from "next/link";
import { serverClient } from "../lib/supabase-server";
import DistrictPicker from "../components/DistrictPicker";
import {
  Icon,
  StarBar,
  averageStars,
  tradeList,
  money,
  area,
} from "../lib/icons";
import { getT } from "../lib/lang-server";

export default async function FindWorkers({ searchParams }) {
  const params = await searchParams;
  const t = await getT();
  const trade = params.trade || "";
  const district = params.district || "";

  const supabase = await serverClient();

  let query = supabase
    .from("profiles")
    .select("id, name, phone, skill, daily_rate, about, district, upazila")
    .eq("role", "worker")
    .eq("is_active", true);

  if (trade) {
    query = query.eq("skill", trade);
  }

  if (district) {
    query = query.eq("district", district);
  }

  const { data: workers } = await query.order("created_at", {
    ascending: false,
  });

  const rows = workers || [];

  const {
    data: { user },
  } = await supabase.auth.getUser();

  let scores = {};

  if (rows.length > 0) {
    const ids = rows.map((w) => w.id);

    const { data: stars } = await supabase
      .from("ratings")
      .select("worker_id, stars")
      .in("worker_id", ids);

    scores = averageStars(stars);
  }

  function tradeHref(t) {
    const on = t === trade;
    const bits = [];

    if (!on) bits.push("trade=" + t);
    if (district) bits.push("district=" + district);

    return bits.length ? "/find-workers?" + bits.join("&") : "/find-workers";
  }

  return (
    <>
      <section className="page-top">
        <h1>{t("শ্রমিক খুঁজুন")}</h1>
        <p>{t("কোনো একটা কাজের ছবিতে চাপ দিলে শুধু সেই কাজের লোক দেখাবে।")}</p>
      </section>

      <div className="wrap">
        <div className="filter-strip">
          {tradeList.map((t) => {
            const on = t === trade;

            return (
              <Link
                key={t}
                className={on ? "pick on" : "pick"}
                href={tradeHref(t)}
              >
                <Icon name={t} size={30} color={on ? "#ffffff" : "#1B5CFF"} />
                <span>{t}</span>
              </Link>
            );
          })}
        </div>

        <div className="panel" style={{ padding: "18px 20px" }}>
          <DistrictPicker
            basePath="/find-workers"
            district={district}
            trade={trade}
          />
        </div>

        <p className="dim">
          {rows.length === 0
            ? t("কোনো শ্রমিক পাওয়া যায়নি। খোঁজ আরেকটু বড় করুন।")
            : rows.length + " " + t("জন শ্রমিক পাওয়া গেছে")}
        </p>

        <div className="cards">
          {rows.map((w) => (
            <div className="card" key={w.id}>
              <div className="card-body">
                <p className="trade">
                  <Icon name={w.skill} size={16} color="#1B5CFF" />
                  {w.skill || t("কাজ লেখা নেই")}
                </p>

                <h3>{w.name}</h3>

                <ul className="facts">
                  <li>{area(w)}</li>
                  <li>
                    <StarBar score={scores[w.id]} />
                  </li>
                  <li>
                    {user ? w.phone : <Link href="/login">{t("দেখতে লগইন করুন")}</Link>}
                  </li>
                </ul>

                {w.about && (
                  <p className="dim" style={{ margin: "10px 0 0 0" }}>
                    {w.about}
                  </p>
                )}
              </div>

              <div className="card-end">
                <div className="wage">
                  {w.daily_rate ? money(w.daily_rate) : "-"}
                  <small>{t("প্রতিদিন")}</small>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
