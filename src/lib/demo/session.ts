export type DemoRole = "admin" | "staff" | "customer";

export interface DemoSessionUser {
  id: string;
  email: string;
  fullName: string;
  phone: string;
  role: DemoRole;
}

export const DEMO_COOKIE_NAME = "dw_demo_session";

const DEMO_SECRET =
  process.env.AUTH_SECRET ||
  process.env.CRON_SECRET ||
  "darshan-wala-demo-signing-key-pune-9890671071";

function toBase64Url(bytes: Uint8Array): string {
  let bin = "";
  for (let i = 0; i < bytes.length; i++) {
    bin += String.fromCharCode(bytes[i]);
  }
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(str: string): Uint8Array {
  const padded = str.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((str.length + 3) % 4);
  const bin = atob(padded);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) {
    out[i] = bin.charCodeAt(i);
  }
  return out;
}

async function hmacSign(message: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(DEMO_SECRET),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(message));
  return toBase64Url(new Uint8Array(sig));
}

export async function signDemoSession(user: DemoSessionUser): Promise<string> {
  const payload = toBase64Url(new TextEncoder().encode(JSON.stringify(user)));
  const sig = await hmacSign(payload);
  return `${payload}.${sig}`;
}

export async function verifyDemoSession(token: string | undefined): Promise<DemoSessionUser | null> {
  if (!token || !token.includes(".")) return null;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return null;
  const expected = await hmacSign(payload);
  if (sig !== expected) return null;
  try {
    const json = new TextDecoder().decode(fromBase64Url(payload));
    const parsed = JSON.parse(json) as DemoSessionUser;
    if (!parsed?.role || !parsed?.email) return null;
    return parsed;
  } catch {
    return null;
  }
}

export const DEMO_ACCOUNTS: (DemoSessionUser & { password: string })[] = [
  {
    id: "demo-admin-001",
    email: "admin@darshanwala.com",
    password: "Admin@123",
    fullName: "Pravin (Admin)",
    phone: "+91 98906 71071",
    role: "admin",
  },
  {
    id: "demo-staff-001",
    email: "staff@darshanwala.com",
    password: "Staff@123",
    fullName: "Milind Kulkarni (Staff)",
    phone: "+91 98220 44556",
    role: "staff",
  },
  {
    id: "demo-customer-001",
    email: "customer@darshanwala.com",
    password: "Customer@123",
    fullName: "Arvind Deshmukh (Pilgrim)",
    phone: "+91 97650 88990",
    role: "customer",
  },
];
