import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  // Gracefully allow public pages to run even before Supabase env vars are configured
  if (!url || !key) {
    return supabaseResponse;
  }

  const supabase = createServerClient(url, key, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet: { name: string; value: string; options: CookieOptions }[]) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        supabaseResponse = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) =>
          supabaseResponse.cookies.set(name, value, options)
        );
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const pathname = request.nextUrl.pathname;
  const isProtected =
    pathname.startsWith("/admin") ||
    pathname.startsWith("/staff") ||
    pathname.startsWith("/account");

  if (isProtected && !user) {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = "/login";
    redirectUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(redirectUrl);
  }

  if (user && isProtected) {
    // Check role from JWT custom claim or fallback to profiles table
    let role = (user.app_metadata?.user_role ||
      user.user_metadata?.role ||
      "customer") as string;

    const { data: profile } = await supabase
      .from("profiles")
      .select("role, is_active")
      .eq("id", user.id)
      .maybeSingle();

    if (profile) {
      if (profile.is_active === false) {
        const blockedUrl = request.nextUrl.clone();
        blockedUrl.pathname = "/login";
        blockedUrl.searchParams.set("error", "account_disabled");
        return NextResponse.redirect(blockedUrl);
      }
      role = profile.role;
    }

    if (pathname.startsWith("/admin") && role !== "admin") {
      const target = request.nextUrl.clone();
      target.pathname = role === "staff" ? "/staff" : "/account";
      return NextResponse.redirect(target);
    }

    if (pathname.startsWith("/staff") && role !== "staff" && role !== "admin") {
      const target = request.nextUrl.clone();
      target.pathname = "/account";
      return NextResponse.redirect(target);
    }
  }

  return supabaseResponse;
}
