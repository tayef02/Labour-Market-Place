import { supabase } from "../lib/supabase";
import DistrictPicker from "../components/DistrictPicker";
import { Icon, money } from "../lib/icons";
import { getT } from "../lib/lang-server";

function groupByTrade(rows) {
  const box = {};

  for (const row of rows) {
    const trade = row.job_type;
    const wage = Number(row.wage);

    if (!box[trade]) {
      box[trade] = { trade: trade, count: 0, sum: 0, low: wage, high: wage };
    }

    box[trade].count += 1;
    box[trade].sum += wage;

    if (wage < box[trade].low) box[trade].low = wage;
    if (wage > box[trade].high) box[trade].high = wage;
  }

  const list = [];

  for (const key in box) {
    box[key].average = Math.round(box[key].sum / box[key].count);
    list.push(box[key]);
  }

  list.sort((a, b) => b.average - a.average);

  return list;
}

export default async function WageRates({ searchParams }) {
  const params = await searchParams;
  const t = await getT();
  const district = params.district || "";

  let query = supabase.from("jobs").select("job_type, wage");

  if (district) {
    query = query.eq("district", district);
  }

  const { data } = await query;
  const rows = data || [];
  const list = groupByTrade(rows);

  let topWage = 1;

  for (const r of list) {
    if (r.high > topWage) topWage = r.high;
  }

  return (
    <>
      <section className="page-top">
        <h1>{t("মজুরির হার")}</h1>
        <p>
          {t("এই সাইটে পোস্ট হওয়া কাজ থেকে হিসাব করা — নিয়োগদাতারা আসলে কত দিচ্ছেন।")}
        </p>
      </section>

      <div className="wrap">
        <div className="panel" style={{ padding: "18px 20px" }}>
          <DistrictPicker basePath="/wage-rates" district={district} trade="" />
        </div>

        <p className="dim">
          {rows.length === 0
            ? ""
            : rows.length + " " + t("টি কাজের পোস্ট থেকে হিসাব করা")}
        </p>

        <div className="panel">
          <div className="range-key">
            <span>
              <i className="k-band"></i>
              {t("সবচেয়ে কম থেকে সবচেয়ে বেশি")}
            </span>
            <span>
              <i className="k-avg"></i>
              {t("গড়")}
            </span>
          </div>

          {list.length === 0 ? (
            <p className="empty">{t("এখানে এখনো কোনো কাজ পোস্ট হয়নি।")}</p>
          ) : (
            list.map((r) => {
              const left = (r.low / topWage) * 100;
              let width = ((r.high - r.low) / topWage) * 100;

              if (width < 2) width = 2;

              const tick = (r.average / topWage) * 100;

              return (
                <div className="range-row" key={r.trade}>
                  <Icon name={r.trade} size={26} color="#1B5CFF" />
                  <b>{r.trade}</b>

                  <div
                    className="range-track"
                    title={money(r.low) + " - " + money(r.high)}
                  >
                    <i></i>
                    <u style={{ left: left + "%", width: width + "%" }}></u>
                    <s style={{ left: tick + "%" }}></s>
                  </div>

                  <span className="num range-end">{money(r.average)}</span>
                  <span className="range-count">
                    {r.count} {t("টি পোস্ট")}
                  </span>
                </div>
              );
            })
          )}

          <p className="note">
            {t("দৈনিক মজুরি, টাকায়। এটা একটা ধারণা, বাঁধা দাম নয়।")}
          </p>
        </div>
      </div>
    </>
  );
}
