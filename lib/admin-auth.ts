import crypto from "crypto";
import { cookies } from "next/headers";

export const SESSION_COOKIE_NAME = "tiadmin_session";
const SESSION_TTL_MS = 24 * 60 * 60 * 1000; // 24 giờ

// Salted scrypt hash (<saltHex>:<hashHex>) — không lưu mật khẩu dạng rõ trong mã nguồn.
// Nên ghi đè bằng biến môi trường ADMIN_USERNAME & ADMIN_PASSWORD_HASH trên Netlify/Vercel khi dùng lâu dài.
const DEFAULT_ADMIN_USERNAME = "admin";
const DEFAULT_ADMIN_PASSWORD_HASH =
  "2e8c426a057fb73905bc8b3fa18f9aa6:180e0c0368d2862153943cdddffca008dab4652519a4f1c0f91826d6e0250b316599151a2caef63dbde5a3b7230e84f4b6364560ee65f85c4b3c8b657807eafe";

function getAdminUsername(): string {
  return process.env.ADMIN_USERNAME?.trim() || DEFAULT_ADMIN_USERNAME;
}

function getAdminPasswordHash(): string {
  return process.env.ADMIN_PASSWORD_HASH?.trim() || DEFAULT_ADMIN_PASSWORD_HASH;
}

function getSessionSecret(): string {
  const fromEnv = process.env.ADMIN_SESSION_SECRET?.trim();
  if (fromEnv) return fromEnv;
  // Derived deterministically from hash + service key if no dedicated secret env is provided
  return crypto
    .createHash("sha256")
    .update(`${getAdminPasswordHash()}:${process.env.SUPABASE_SERVICE_ROLE_KEY ?? "tiadmin-local"}`)
    .digest("hex");
}

function timingSafeStringEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a, "utf8");
  const bufB = Buffer.from(b, "utf8");
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function verifyPasswordScrypt(password: string, storedHash: string): boolean {
  const parts = storedHash.split(":");
  if (parts.length !== 2) return false;
  const [saltHex, expectedHex] = parts;
  if (!saltHex || !expectedHex) return false;

  try {
    const derived = crypto.scryptSync(password, saltHex, 64).toString("hex");
    const derivedBuf = Buffer.from(derived, "hex");
    const expectedBuf = Buffer.from(expectedHex, "hex");
    if (derivedBuf.length !== expectedBuf.length) return false;
    return crypto.timingSafeEqual(derivedBuf, expectedBuf);
  } catch {
    return false;
  }
}

export function verifyAdminCredentials(username: string, password: string): boolean {
  if (typeof username !== "string" || typeof password !== "string") return false;
  const userOk = timingSafeStringEqual(username.trim(), getAdminUsername());
  const passOk = verifyPasswordScrypt(password, getAdminPasswordHash());
  return userOk && passOk;
}

export function createSessionToken(username: string): string {
  const exp = Date.now() + SESSION_TTL_MS;
  const payload = Buffer.from(JSON.stringify({ u: username, exp }), "utf8").toString("base64url");
  const sig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(payload)
    .digest("base64url");
  return `${payload}.${sig}`;
}

export function verifySessionToken(token: string | undefined): { valid: boolean; username?: string } {
  if (!token) return { valid: false };
  const parts = token.split(".");
  if (parts.length !== 2) return { valid: false };
  const [payload, sig] = parts;
  if (!payload || !sig) return { valid: false };

  try {
    const expectedSig = crypto
      .createHmac("sha256", getSessionSecret())
      .update(payload)
      .digest("base64url");
    if (!timingSafeStringEqual(sig, expectedSig)) return { valid: false };

    const decoded = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as {
      u?: string;
      exp?: number;
    };
    if (!decoded.u || !decoded.exp || Date.now() > decoded.exp) {
      return { valid: false };
    }
    return { valid: true, username: decoded.u };
  } catch {
    return { valid: false };
  }
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE_NAME)?.value;
  return verifySessionToken(token).valid;
}
