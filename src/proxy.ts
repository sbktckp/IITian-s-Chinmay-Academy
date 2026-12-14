import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function proxy(request: NextRequest) {
  // The old site linked to /Videos as well as /videos.
  if (request.nextUrl.pathname === "/Videos") {
    const url = request.nextUrl.clone();
    url.pathname = "/videos";
    return NextResponse.redirect(url, 308);
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  let response = NextResponse.next({ request });
  if (!supabaseUrl || !key) return response;

  // Refresh the Supabase session cookie so server components see a valid user.
  const supabase = createServerClient(supabaseUrl, key, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (toSet) => {
        toSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        toSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });
  await supabase.auth.getClaims();
  return response;
}

export const config = {
  matcher: ["/Videos", "/admin/:path*", "/courses/:path*", "/dashboard/:path*", "/learn/:path*", "/login", "/account/:path*", "/api/me", "/api/checkout/:path*", "/api/download/:path*"],
};
