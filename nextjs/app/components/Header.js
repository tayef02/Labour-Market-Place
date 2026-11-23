import Link from "next/link";
import { serverClient } from "../lib/supabase-server";
import Logout from "./Logout";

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
        লেবার মার্কেট প্লেস
      </Link>

      <ul className="menu">
        {menuLinks.map(([href, label]) => (
          <li key={href}>
            <Link href={href}>{label}</Link>
          </li>
        ))}

        {profile ? (
          <>
            {profile.role === "admin" && (
              <li>
                <Link href="/admin">অ্যাডমিন</Link>
              </li>
            )}
            <li>
              <Link href="/dashboard">{profile.name}</Link>
            </li>
            <li>
              <Logout />
            </li>
          </>
        ) : (
          <>
            <li>
              <Link href="/login">লগইন</Link>
            </li>
            <li>
              <Link href="/register" className="btn btn-main">
                নিবন্ধন
              </Link>
            </li>
          </>
        )}
      </ul>
    </header>
  );
}
