import { NextResponse } from "next/server";
import {
  checkLoginRateLimit,
  clearFailedLogins,
  CONSTITUENCY_COOKIE_NAME,
  getOrgCookieName,
  getOrgSession,
  LOCALBODY_COOKIE_NAME,
  ORG_COOKIE_NAME,
  ORG_SESSION_TTL_SECONDS,
  recordFailedLogin,
  signOrgSessionToken,
  verifyPasswordScrypt,
} from "@/lib/auth";
import { writeAuditLog } from "@/lib/cms-db";
import { findOrgAccountByUsername } from "@/lib/org-portal-db";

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

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const roleParam = searchParams.get("role");
  const preferredRole =
    roleParam === "constituency" || roleParam === "localbody"
      ? roleParam
      : undefined;
  const session = await getOrgSession(preferredRole);
  return NextResponse.json({
    authenticated: Boolean(session),
    session,
  });
}

export async function POST(request: Request) {
  const ip = `org:${clientIp(request)}`;
  const limit = checkLoginRateLimit(ip);
  if (!limit.allowed) {
    return NextResponse.json(
      {
        error: `Too many failed sign-in attempts. Retry in ${limit.retryAfterSeconds}s.`,
      },
      { status: 429 },
    );
  }

  let body: {
    username?: string;
    password?: string;
    expectedRole?: "constituency" | "localbody";
  };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return NextResponse.json(
      { error: "Malformed sign-in request." },
      { status: 400 },
    );
  }

  try {
    const username = String(body.username || "").trim().toLowerCase();
    const password = String(body.password || "");
    const expectedRole = body.expectedRole;

    if (!username || !password) {
      return NextResponse.json(
        { error: "Username and password are required." },
        { status: 400 },
      );
    }

    const account = await findOrgAccountByUsername(username, expectedRole);
    if (!account || !verifyPasswordScrypt(password, account.passwordHash)) {
      recordFailedLogin(ip);
      return NextResponse.json(
        { error: "Invalid username or password for this portal." },
        { status: 401 },
      );
    }

    clearFailedLogins(ip);
    const sessionPayload = {
      accountId: account.id,
      username: account.username,
      role: account.role,
      constituencyId: account.constituencyId,
      constituencyName: account.constituencyName,
      panchayathId: account.panchayathId,
      panchayathName: account.panchayathName,
    };
    const token = signOrgSessionToken(sessionPayload);

    try {
      await writeAuditLog(
        account.username,
        "LOGIN",
        account.role === "constituency" ? "constituency_portal" : "localbody_portal",
        account.panchayathName || account.constituencyName,
      );
    } catch {
      // Do not fail sign-in if audit logging fails
    }

    const secure = isHttpsRequest(request);
    const response = NextResponse.json({
      authenticated: true,
      session: sessionPayload,
    });
    const cookieOpts = {
      value: token,
      httpOnly: true,
      sameSite: "lax" as const,
      secure,
      path: "/",
      maxAge: ORG_SESSION_TTL_SECONDS,
    };
    response.cookies.set({
      name: getOrgCookieName(account.role),
      ...cookieOpts,
    });
    response.cookies.set({
      name: ORG_COOKIE_NAME,
      ...cookieOpts,
    });
    return response;
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Portal sign-in temporarily unavailable.",
      },
      { status: 500 },
    );
  }
}

export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url);
  const roleParam = searchParams.get("role");
  const secure = isHttpsRequest(request);
  const response = NextResponse.json({ authenticated: false });
  const clearCookie = (name: string) => {
    response.cookies.set({
      name,
      value: "",
      httpOnly: true,
      sameSite: "lax",
      secure,
      path: "/",
      maxAge: 0,
    });
  };
  if (roleParam === "constituency" || roleParam === "localbody") {
    clearCookie(getOrgCookieName(roleParam));
    const current = await getOrgSession();
    if (!current || current.role === roleParam) {
      clearCookie(ORG_COOKIE_NAME);
    }
  } else {
    clearCookie(ORG_COOKIE_NAME);
    clearCookie(CONSTITUENCY_COOKIE_NAME);
    clearCookie(LOCALBODY_COOKIE_NAME);
  }
  return response;
}
