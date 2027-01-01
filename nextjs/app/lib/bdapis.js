const BASE = "https://bdapis.com/api/v1.2";

function rowsOf(json) {
  if (Array.isArray(json)) {
    return json;
  }

  if (json && Array.isArray(json.data)) {
    return json.data;
  }

  return [];
}

function nameOf(row, keys) {
  if (typeof row === "string") {
    return row;
  }

  for (const key of keys) {
    if (row && typeof row[key] === "string" && row[key].length > 0) {
      return row[key];
    }
  }

  return "";
}

function listOf(row, keys) {
  for (const key of keys) {
    if (row && Array.isArray(row[key])) {
      return row[key].map((u) => nameOf(u, ["upazilla", "upazila", "name"]));
    }
  }

  return [];
}

export async function fetchDivisions() {
  const res = await fetch(BASE + "/divisions");

  if (!res.ok) {
    throw new Error("divisions " + res.status);
  }

  const names = rowsOf(await res.json())
    .map((r) => nameOf(r, ["division", "name", "title"]))
    .filter(Boolean);

  if (names.length === 0) {
    throw new Error("divisions empty");
  }

  return names;
}

export async function fetchDistricts(division) {
  const res = await fetch(BASE + "/division/" + division.toLowerCase());

  if (!res.ok) {
    throw new Error("districts " + res.status);
  }

  const rows = rowsOf(await res.json());
  const names = [];
  const upazilas = {};

  for (const row of rows) {
    const district = nameOf(row, ["district", "name", "title"]);

    if (!district) {
      continue;
    }

    names.push(district);
    upazilas[district] = listOf(row, [
      "upazilla",
      "upazillas",
      "upazila",
      "upazilas",
    ]);
  }

  if (names.length === 0) {
    throw new Error("districts empty");
  }

  return { names: names, upazilas: upazilas };
}
