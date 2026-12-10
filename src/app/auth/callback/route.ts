import { NextResponse } from "next/server";
import { safeNext } from "@/lib/auth";
import { supabaseConfigured } from "@/lib/env";
import { supabaseServer } from "@/lib/supabase/server";

/** Landing URL for Supabase email confirmation links. */
export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  if (supabaseConfigured && code) {
    const { error } = await (await supabaseServer()).auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(new URL(safeNext(url.searchParams.get("next")), url.origin));
  }
  const toAdmin = url.searchParams.get("next")?.startsWith("/admin");
  return NextResponse.redirect(new URL(toAdmin ? "/admin/login?error=google" : "/login?error=confirm", url.origin));
}
