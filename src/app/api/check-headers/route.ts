import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const rateLimit = new Map<string, number[]>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const hits = (rateLimit.get(ip) ?? []).filter((t) => now - t < 60_000);
  if (hits.length >= 10) return false;
  hits.push(now);
  rateLimit.set(ip, hits);
  return true;
}

const schema = z.object({ url: z.string().url().max(2000) });

export async function GET(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  if (!checkRateLimit(ip)) return NextResponse.json({ error: "Too many requests" }, { status: 429 });

  const raw = req.nextUrl.searchParams.get("url") ?? "";
  const parsed = schema.safeParse({ url: raw });
  if (!parsed.success) return NextResponse.json({ error: "Invalid URL" }, { status: 400 });

  const start = Date.now();
  try {
    const res = await fetch(parsed.data.url, {
      method: "HEAD",
      redirect: "follow",
      signal: AbortSignal.timeout(10_000),
    });
    const headers: Record<string, string> = {};
    res.headers.forEach((value, key) => { headers[key] = value; });
    return NextResponse.json({
      status: res.status,
      statusText: res.statusText,
      responseTime: Date.now() - start,
      headers,
      finalUrl: res.url,
    });
  } catch (err) {
    return NextResponse.json({ error: err instanceof Error ? err.message : "Fetch failed" }, { status: 502 });
  }
}
