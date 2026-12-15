import { NextResponse } from "next/server";
import {
  checkLoginRateLimit,
  clearFailedLogins,
  getOrgSession,
  ORG_COOKIE_NAME,
  recordFailedLogin,
  signOrgSessionToken,
  verifyPasswordScrypt,
} from "@/lib/auth";
import { writeAuditLog } from "@/lib/cms-db";
import { findOrgAccountByUsername } from "@/lib/org-portal-db";

function clientIp(request: Request): string {
  const fwd = request.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return "local";
}

export async function GET() {
  const session = await getOrgSession();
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

  try {
    const body = (await request.json()) as {
      username?: string;
      password?: string;
      expectedRole?: "constituency" | "localbody";
    };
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

    await writeAuditLog(
      account.username,
      "LOGIN",
      account.role === "constituency" ? "constituency_portal" : "localbody_portal",
      account.panchayathName || account.constituencyName,
    );

    const response = NextResponse.json({
      authenticated: true,
      session: sessionPayload,
    });
    response.cookies.set({
      name: ORG_COOKIE_NAME,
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
  const response = NextResponse.json({ authenticated: false });
  response.cookies.set({
    name: ORG_COOKIE_NAME,
    value: "",
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return response;
}
