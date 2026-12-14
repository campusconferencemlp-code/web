import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  checkLoginRateLimit,
  clearFailedLogins,
  getAdminEmail,
  getAdminSession,
  isUsingDefaultCredentials,
  recordFailedLogin,
  signSessionToken,
  verifyPassword,
} from "@/lib/auth";
import { writeAuditLog } from "@/lib/cms-db";

function clientIp(request: Request): string {
  const fwd = request.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return "local";
}

export async function GET() {
  const session = await getAdminSession();
  return NextResponse.json({
    authenticated: Boolean(session),
    session,
    isDefaultCredentials: isUsingDefaultCredentials(),
    adminEmailHint: getAdminEmail(),
  });
}

export async function POST(request: Request) {
  const ip = clientIp(request);
  const limit = checkLoginRateLimit(ip);
  if (!limit.allowed) {
    return NextResponse.json(
      {
        error: `Too many failed sign-in attempts. Retry in ${limit.retryAfterSeconds}s.`,
      },
      { status: 429 },
    );
  }

  try {
    const body = (await request.json()) as {
      email?: string;
      password?: string;
    };
    const submittedEmail = String(body.email || "").trim().toLowerCase();
    const submittedPassword = String(body.password || "");

    const expectedEmail = getAdminEmail();
    if (
      submittedEmail !== expectedEmail ||
      !verifyPassword(submittedPassword)
    ) {
      recordFailedLogin(ip);
      return NextResponse.json(
        { error: "Invalid administrator email or password." },
        { status: 401 },
      );
    }

    clearFailedLogins(ip);
    const token = signSessionToken(expectedEmail);
    await writeAuditLog(
      expectedEmail,
      "LOGIN",
      "admin_session",
      `Signed in from ${ip}`,
    );

    const response = NextResponse.json({
      authenticated: true,
      session: { email: expectedEmail, role: "district_admin" },
    });
    response.cookies.set({
      name: ADMIN_COOKIE_NAME,
      value: token,
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 12,
    });
    return response;
  } catch {
    return NextResponse.json(
      { error: "Malformed sign-in request." },
      { status: 400 },
    );
  }
}

export async function DELETE() {
  const session = await getAdminSession();
  if (session) {
    await writeAuditLog(session.email, "LOGOUT", "admin_session", "Signed out");
  }

  const response = NextResponse.json({ authenticated: false });
  response.cookies.set({
    name: ADMIN_COOKIE_NAME,
    value: "",
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return response;
}
