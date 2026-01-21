import { NextResponse } from "next/server";
import { jwtVerify } from "jose";
import { getCookie } from "./lib/cookie.helper";

const REFRESH_COOKIE = "accessToken";

export async function middleware(req) {
  const refreshToken = req.cookies.get(REFRESH_COOKIE)?.value;

  

  console.log("Refresh token from middleware:", refreshToken);


  // // ❌ No session at all
  // if (!refreshToken) {
  //   return NextResponse.redirect(new URL("/login", req.url));
  // }
  // try {
  //   const secret = new TextEncoder().encode(process.env.JWT_SECRET);
  //   const result = await jwtVerify(refreshToken, secret);
  //   result;
  // } catch (err) {
  //   console.log(err);
    
  //   return NextResponse.redirect(new URL("/login", req.url));
  // }
  return NextResponse.next();
}


export const config = {
  matcher: ["/dashboard/:path*", "/admin/:path*"],
};
