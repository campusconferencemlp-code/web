import { createHmac, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "msf_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 12; // 12 hours

// In-memory login attempt limiter (per IP)
const failedLogins = new Map<string, { count: number; resetAt: number }>();
const MAX_ATTEMPTS = 5;
const WINDOW_MS = 10 * 60 * 1000;

export interface AdminSession {
  email: string;
  role: "district_admin";
  iat: number;
  exp: number;
}

function getAuthSecret(): string {
  return (
    process.env.AUTH_SECRET ||
    "msf-malappuram-dev-secret-change-before-production-deployment"
  );
}

export function isUsingDefaultCredentials(): boolean {
  return !process.env.MSF_ADMIN_PASSWORD && !process.env.MSF_ADMIN_PASSWORD_HASH;
}

export function getAdminEmail(): string {
  return (process.env.ADMIN_EMAIL || "admin@msfmalappuram.org").toLowerCase();
}

export function verifyPassword(submittedPassword: string): boolean {
  const hashSpec = process.env.MSF_ADMIN_PASSWORD_HASH;
  if (hashSpec && hashSpec.includes(":")) {
    const [salt, expectedHex] = hashSpec.split(":");
    const derived = scryptSync(submittedPassword, salt, 64);
    const expected = Buffer.from(expectedHex, "hex");
    if (derived.length !== expected.length) return false;
    return timingSafeEqual(derived, expected);
  }

  const configured = process.env.MSF_ADMIN_PASSWORD || "MsfAdmin@2026";
  const a = Buffer.from(submittedPassword, "utf-8");
  const b = Buffer.from(configured, "utf-8");
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export function checkLoginRateLimit(ip: string): {
  allowed: boolean;
  retryAfterSeconds: number;
} {
  const now = Date.now();
  const entry = failedLogins.get(ip);
  if (!entry || now > entry.resetAt) {
    return { allowed: true, retryAfterSeconds: 0 };
  }
  if (entry.count >= MAX_ATTEMPTS) {
    return {
      allowed: false,
      retryAfterSeconds: Math.ceil((entry.resetAt - now) / 1000),
    };
  }
  return { allowed: true, retryAfterSeconds: 0 };
}

export function recordFailedLogin(ip: string): void {
  const now = Date.now();
  const entry = failedLogins.get(ip);
  if (!entry || now > entry.resetAt) {
    failedLogins.set(ip, { count: 1, resetAt: now + WINDOW_MS });
  } else {
    entry.count += 1;
  }
}

export function clearFailedLogins(ip: string): void {
  failedLogins.delete(ip);
}

export function signSessionToken(email: string): string {
  const now = Math.floor(Date.now() / 1000);
  const payload: AdminSession = {
    email,
    role: "district_admin",
    iat: now,
    exp: now + SESSION_TTL_SECONDS,
  };
  const encoded = Buffer.from(JSON.stringify(payload), "utf-8").toString(
    "base64url",
  );
  const sig = createHmac("sha256", getAuthSecret())
    .update(encoded)
    .digest("base64url");
  return `${encoded}.${sig}`;
}

export function verifySessionToken(token?: string | null): AdminSession | null {
  if (!token || !token.includes(".")) return null;
  const [encoded, sig] = token.split(".");
  if (!encoded || !sig) return null;

  const expectedSig = createHmac("sha256", getAuthSecret())
    .update(encoded)
    .digest("base64url");

  const sigBuf = Buffer.from(sig, "utf-8");
  const expBuf = Buffer.from(expectedSig, "utf-8");
  if (sigBuf.length !== expBuf.length) return null;
  if (!timingSafeEqual(sigBuf, expBuf)) return null;

  try {
    const parsed = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf-8"),
    ) as AdminSession;
    const now = Math.floor(Date.now() / 1000);
    if (!parsed.exp || parsed.exp < now) return null;
    return parsed;
  } catch {
    return null;
  }
}

export async function getAdminSession(): Promise<AdminSession | null> {
  const jar = await cookies();
  const token = jar.get(ADMIN_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}
