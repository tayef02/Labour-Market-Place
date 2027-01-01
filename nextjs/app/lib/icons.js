const tradeIcons = {
  /* a brick wall, the plainest sign of masonry */
  Mason:
    '<path d="M3 6h18v12H3z"/><path d="M3 12h18"/><path d="M9 6v6"/><path d="M16 6v6"/><path d="M6.5 12v6"/><path d="M13 12v6"/><path d="M19.5 12v6"/>',
  /* a labourer standing in work clothes */
  Helper:
    '<circle cx="12" cy="4.6" r="2.7"/><path d="M7 21v-6H5.1l2-5.3A2 2 0 0 1 9 8.4h6a2 2 0 0 1 1.9 1.3l2 5.3H17v6"/><path d="M10 21v-4.5h4V21"/>',
  /* a lightning bolt */
  Electrician:
    '<path d="M13 2L4 14h6l-1 8 9-12h-6z"/>',
  /* a pipe with a valve wheel */
  Plumber:
    '<path d="M2 10h6v4H2z"/><path d="M16 10h6v4h-6z"/><path d="M8 12h8"/><circle cx="12" cy="12" r="3.2"/><path d="M12 4.5v4.3"/><path d="M9.6 4.5h4.8"/>',
  /* a hammer, head across the top and handle straight down */
  Carpenter:
    '<path d="M4.5 3.5h15v3.6a2.4 2.4 0 0 1-2.4 2.4H6.9a2.4 2.4 0 0 1-2.4-2.4z"/><path d="M10.4 9.5h3.2V21h-3.2z"/>',
  /* a paint roller over its tray */
  Painter:
    '<path d="M3 4h11v5H3z"/><path d="M14 6.5h3.5a2 2 0 0 1 2 2V11h-5.5"/><path d="M11 11v3"/><path d="M7.5 14h7v7h-7z"/>',
  /* a broom */
  Cleaner:
    '<path d="M15 2.5l-5 8.5"/><path d="M7 11h10l2.5 10.5h-15z"/><path d="M10.5 14v4.5"/><path d="M14.5 14v4.5"/>',
  /* a cooking pot with steam */
  Cook:
    '<path d="M3.5 11h17v4a5 5 0 0 1-5 5h-7a5 5 0 0 1-5-5z"/><path d="M2 11h20"/><path d="M8.5 7.5c0-1.5 1.5-1.5 1.5-3"/><path d="M14 7.5c0-1.5 1.5-1.5 1.5-3"/>',
  /* two crates, for carrying loads */
  Loader:
    '<path d="M3 12h8v9H3z"/><path d="M13 7h8v14h-8z"/><path d="M3 16h8"/><path d="M13 12h8"/>',
  /* a steering wheel */
  Driver:
    '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3"/><path d="M12 3.5V9"/><path d="M5.2 16.2L9.4 13.7"/><path d="M18.8 16.2l-4.2-2.5"/>',
};

const signIcons = {
  worker:
    '<circle cx="12" cy="6" r="3"/><path d="M6 21v-6l-2-1 2.5-5h11L20 14l-2 1v6"/><path d="M10 21v-4h4v4"/>',
  boss:
    '<path d="M3 20h18"/><path d="M5 20V9l5-4 5 4v11"/><path d="M15 20v-7h4v7"/><path d="M9 20v-5h2v5"/>',
  mic:
    '<path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3z"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M12 18v3"/>',
  tick: '<path d="M4 12.5l5.5 5.5L20 7"/>',
  cross: '<path d="M6 6l12 12"/><path d="M18 6L6 18"/>',
  money:
    '<path d="M4 6h16v12H4z"/><circle cx="12" cy="12" r="3"/><path d="M8 12h.01"/><path d="M16 12h.01"/>',
  place:
    '<path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
};

export const tradeList = [
  "Mason",
  "Helper",
  "Electrician",
  "Plumber",
  "Carpenter",
  "Painter",
  "Cleaner",
  "Cook",
  "Loader",
  "Driver",
];

export function Icon({ name, size = 24, color = "#1B5CFF", weight = 1.7 }) {
  const inside = tradeIcons[name] || signIcons[name] || tradeIcons.Helper;

  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke={color}
      strokeWidth={weight}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: inside }}
    />
  );
}

export function money(amount) {
  return "৳" + amount;
}

export function area(row) {
  return (row.upazila || "-") + ", " + (row.district || "-");
}

export function StarBar({ score }) {
  if (score == null) {
    return <span className="dim">রেটিং নেই</span>;
  }

  const full = Math.round(score);
  let line = "";

  for (let i = 1; i <= 5; i++) {
    line += i <= full ? "★" : "☆";
  }

  return (
    <>
      <span className="stars">{line}</span> {score.toFixed(1)}
    </>
  );
}

export function averageStars(rows) {
  const totals = {};

  if (!rows) {
    return {};
  }

  for (const r of rows) {
    if (!totals[r.worker_id]) {
      totals[r.worker_id] = { sum: 0, count: 0 };
    }
    totals[r.worker_id].sum += r.stars;
    totals[r.worker_id].count += 1;
  }

  const out = {};

  for (const key in totals) {
    out[key] = totals[key].sum / totals[key].count;
  }

  return out;
}
