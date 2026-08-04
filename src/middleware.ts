import { NextResponse, type NextRequest } from "next/server";
import { PRIVACY_ZONE_COOKIE, resolvePrivacyZone } from "@/lib/privacy-zone";

type RequestWithGeo = NextRequest & {
  geo?: { country?: string | null; region?: string | null };
};

export function middleware(request: NextRequest) {
  const req = request as RequestWithGeo;
  const country = request.headers.get("x-vercel-ip-country") || req.geo?.country || "";
  const region =
    request.headers.get("x-vercel-ip-country-region") || req.geo?.region || "";

  const zone = resolvePrivacyZone(country, region);
  const response = NextResponse.next();
  response.cookies.set(PRIVACY_ZONE_COOKIE, zone, {
    path: "/",
    maxAge: 60 * 60 * 24,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production"
  });
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"]
};
