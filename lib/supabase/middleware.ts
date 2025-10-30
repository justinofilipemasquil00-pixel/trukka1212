import { createServerClient } from "@supabase/ssr"
import { NextResponse, type NextRequest } from "next/server"

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
          supabaseResponse = NextResponse.next({
            request,
          })
          cookiesToSet.forEach(({ name, value, options }) => supabaseResponse.cookies.set(name, value, options))
        },
      },
    },
  )

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (
    !user &&
    !request.nextUrl.pathname.startsWith("/login") &&
    !request.nextUrl.pathname.startsWith("/register") &&
    !request.nextUrl.pathname.startsWith("/auth") &&
    request.nextUrl.pathname !== "/"
  ) {
    const url = request.nextUrl.clone()
    url.pathname = "/login"
    return NextResponse.redirect(url)
  }

  if (user && (request.nextUrl.pathname.startsWith("/login") || request.nextUrl.pathname.startsWith("/register"))) {
    // Get user profile to determine redirect
    const { data: profileData } = await supabase.from("profiles").select("user_type").eq("id", user.id).single()

    const url = request.nextUrl.clone()
    if (profileData?.user_type === "cargo_owner") {
      url.pathname = "/cargo-owner/dashboard"
    } else if (profileData?.user_type === "truck_driver") {
      url.pathname = "/driver/dashboard"
    } else if (profileData?.user_type === "admin") {
      url.pathname = "/admin/dashboard"
    } else {
      url.pathname = "/"
    }
    return NextResponse.redirect(url)
  }

  return supabaseResponse
}
