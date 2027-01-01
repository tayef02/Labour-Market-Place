import Link from "next/link";
import { supabase } from "../lib/supabase";
import { Icon, tradeList, money, area } from "../lib/icons";
import { getT } from "../lib/lang-server";

export default async function Jobs({ searchParams }) {
  const params = await searchParams;
  const t = await getT();
  const picked = params.trade || "";

  let query = supabase.from("jobs").select("*").in("status", ["open", "closed"]);

  if (picked) {
    query = query.eq("job_type", picked);
  }

  const { data: jobs } = await query.order("created_at", { ascending: false });

  return (
    <>
      <section className="page-top">
        <h1>{t("খোলা কাজ")}</h1>
        <p>{t("কোনো একটা কাজের ছবিতে চাপ দিলে শুধু সেই কাজগুলো দেখাবে।")}</p>
      </section>

      <div className="wrap">
        <div className="filter-strip">
          {tradeList.map((trade) => {
            const on = trade === picked;

            return (
              <Link
                key={trade}
                className={on ? "pick on" : "pick"}
                href={on ? "/jobs" : `/jobs?trade=${trade}`}
              >
                <Icon name={trade} size={30} color={on ? "#ffffff" : "#1B5CFF"} />
                <span>{trade}</span>
              </Link>
            );
          })}
        </div>

        <p className="dim">
          {!jobs || jobs.length === 0
            ? t("কিছু পাওয়া যায়নি।")
            : jobs.length + " " + t("টি কাজ পাওয়া গেছে")}
        </p>

        <div className="cards">
          {jobs &&
            jobs.map((j) => {
              const filled = j.status !== "open";

              return (
                <div className={filled ? "card off" : "card"} key={j.id}>
                  <div className="card-body">
                    <p className="trade">
                      <Icon name={j.job_type} size={16} color="#1B5CFF" />
                      {j.job_type}
                    </p>

                    <h3>
                      <Link href={`/jobs/${j.id}`}>{j.title}</Link>
                    </h3>

                    <ul className="facts">
                      <li>{area(j)}</li>
                      <li>{j.start_date || "-"}</li>
                      <li>{(j.workers_needed || 1) + " " + t("জন")}</li>
                      <li>{j.client_name || "-"}</li>
                    </ul>
                  </div>

                  <div className="card-end">
                    <div className="wage">
                      {money(j.wage)}
                      <small>{t("প্রতিদিন")}</small>
                    </div>

                    {filled ? (
                      <span className="stamp off">{t("পূরণ হয়েছে")}</span>
                    ) : (
                      <Link href={`/jobs/${j.id}`} className="btn btn-main">
                        {t("দেখুন")}
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
        </div>
      </div>
    </>
  );
}
