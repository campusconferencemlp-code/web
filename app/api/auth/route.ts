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

function isHttpsRequest(request: Request): boolean {
  const proto = request.headers.get("x-forwarded-proto");
  if (proto) return proto.split(",")[0].trim().toLowerCase() === "https";
  return request.url.startsWith("https://");
}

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

  let body: { email?: string; password?: string };
  try {
    body = (await request.json()) as { email?: string; password?: string };
  } catch {
    return NextResponse.json(
      { error: "Malformed sign-in request." },
      { status: 400 },
    );
  }

  try {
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
    try {
      await writeAuditLog(
        expectedEmail,
        "LOGIN",
        "admin_session",
        `Signed in from ${ip}`,
      );
    } catch {
      // Audit log failure must not block verified administrator sign-in
    }

    const response = NextResponse.json({
      authenticated: true,
      session: { email: expectedEmail, role: "district_admin" },
    });
    response.cookies.set({
      name: ADMIN_COOKIE_NAME,
      value: token,
      httpOnly: true,
      sameSite: "lax",
      secure: isHttpsRequest(request),
      path: "/",
      maxAge: 60 * 60 * 12,
    });
    return response;
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Sign-in service temporarily unavailable.",
      },
      { status: 500 },
    );
  }
}

export async function DELETE(request: Request) {
  const session = await getAdminSession();
  if (session) {
    try {
      await writeAuditLog(session.email, "LOGOUT", "admin_session", "Signed out");
    } catch {
      // Ignore audit log failure on sign out
    }
  }

  const response = NextResponse.json({ authenticated: false });
  response.cookies.set({
    name: ADMIN_COOKIE_NAME,
    value: "",
    httpOnly: true,
    sameSite: "lax",
    secure: isHttpsRequest(request),
    path: "/",
    maxAge: 0,
  });
  return response;
}
