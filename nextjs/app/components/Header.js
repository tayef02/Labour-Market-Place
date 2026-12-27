import Link from "next/link";
import { serverClient } from "../lib/supabase-server";
import { getT } from "../lib/lang-server";
import Logout from "./Logout";
import LangSwitch from "./LangSwitch";

const menuLinks = [
  ["/", "হোম"],
  ["/jobs", "কাজ"],
  ["/find-workers", "শ্রমিক খুঁজুন"],
  ["/wage-rates", "মজুরির হার"],
  ["/blog", "দিনলিপি"],
  ["/complaints", "সহায়তা"],
  ["/about", "পরিচিতি"],
];

export default async function Header() {
  const t = await getT();
  const supabase = await serverClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  let profile = null;

  if (user) {
    const result = await supabase
      .from("profiles")
      .select("name, role")
      .eq("id", user.id)
      .maybeSingle();

    profile = result.data;
  }

  return (
    <header className="topbar">
      <Link href="/" className="brand">
        {t("লেবার মার্কেট প্লেস")}
      </Link>

      <ul className="menu">
        {menuLinks.map(([href, label]) => (
          <li key={href}>
            <Link href={href}>{t(label)}</Link>
          </li>
        ))}

        {profile ? (
          <>
            {profile.role === "admin" && (
              <li>
                <Link href="/admin">{t("অ্যাডমিন")}</Link>
              </li>
            )}
            <li>
              <Link href="/dashboard">{profile.name}</Link>
            </li>
            <li>
              <Link href="/profile">{t("প্রোফাইল")}</Link>
            </li>
            <li>
              <Logout />
            </li>
          </>
        ) : (
          <>
            <li>
              <Link href="/login">{t("লগইন")}</Link>
            </li>
            <li>
              <Link href="/register" className="btn btn-main">
                {t("নিবন্ধন")}
              </Link>
            </li>
          </>
        )}

        <li>
          <LangSwitch />
        </li>
      </ul>
    </header>
  );
}
