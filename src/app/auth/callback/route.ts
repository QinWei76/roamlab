import { NextRequest, NextResponse } from "next/server";
import { createClient } from "../../../lib/supabase/server";
export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  if(code) {
    try {
      const client = await createClient();
      const {error} = await client.auth.exchangeCodeForSession(code);
      if(!error) return NextResponse.redirect(new URL("/me",request.url));
    } catch { /* Return to sign in on failure. */ }
  }
  return NextResponse.redirect(new URL("/login?error=confirmation",request.url));
}
