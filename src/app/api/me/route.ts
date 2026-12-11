import { NextResponse } from "next/server";
import { getUser } from "@/lib/auth";

/**
 * Who is signed in, for the header on otherwise static pages. Only the name and email
 * of the visitor's own session; never cached anywhere.
 */
export async function GET() {
  const user = await getUser();
  return NextResponse.json(user ? { user: { name: user.name, email: user.email } } : { user: null }, {
    headers: { "Cache-Control": "private, no-store" },
  });
}
