import { redirect } from "next/navigation";
import { serverClient } from "../lib/supabase-server";
import ProfileForm from "./ProfileForm";

export default async function Profile() {
  const supabase = await serverClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select(
      "id, name, phone, role, nid, division, district, upazila, union_name, exact_location, skill, daily_rate, about"
    )
    .eq("id", user.id)
    .maybeSingle();

  if (!profile) {
    redirect("/login");
  }

  return <ProfileForm profile={profile} />;
}
