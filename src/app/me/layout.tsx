import { redirect } from "next/navigation";
import { createClient } from "../../lib/supabase/server";
import type { ReactNode } from "react";

export default async function MeLayout({children}:{children:ReactNode}) {
  const client = await createClient();
  const {data:{user},error} = await client.auth.getUser();
  if(error || !user) redirect("/login");
  return children;
}
