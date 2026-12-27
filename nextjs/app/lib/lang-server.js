import { cookies } from "next/headers";
import { makeT } from "./lang";

export async function getLang() {
  const store = await cookies();
  const picked = store.get("lmp_lang");

  return picked && picked.value === "en" ? "en" : "bn";
}

export async function getT() {
  const lang = await getLang();
  return makeT(lang);
}
