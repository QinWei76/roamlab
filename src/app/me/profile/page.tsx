import { PageShell, InteractiveButton } from "../../../components/shared/RoamShell";
import { createClient } from "../../../lib/supabase/server";
import ProfileForm from "../../../components/auth/ProfileForm";
import { redirect } from "next/navigation";
export default async function Page(){
 const client=await createClient();
 const {data:{user},error:authError}=await client.auth.getUser();
 if(authError||!user)redirect("/login");
 const {data:profile,error}=await client.from("profiles").select("display_name,bio,country,timezone").eq("id",user.id).single();
 return <PageShell title="My Profile" activePath="/me">{error||!profile?<section role="alert"><p>Unable to load your profile. Please try again later.</p><InteractiveButton href="/me">Go back</InteractiveButton></section>:<ProfileForm profile={profile} email={user.email??""} joined={user.created_at.slice(0,10)} userId={user.id}/>}</PageShell>;
}
