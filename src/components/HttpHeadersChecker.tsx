"use client";

import { useState } from "react";
import { FiSearch, FiClock, FiShield, FiAlertTriangle, FiCheckCircle, FiXCircle } from "react-icons/fi";
import { MdHttp } from "react-icons/md";

interface HeadersResult {
  status: number;
  statusText: string;
  responseTime: number;
  headers: Record<string, string>;
  finalUrl: string;
}

const SECURITY_HEADERS = [
  { key: "strict-transport-security", label: "HSTS", desc: "Forces HTTPS" },
  { key: "content-security-policy", label: "CSP", desc: "Content security policy" },
  { key: "x-frame-options", label: "X-Frame-Options", desc: "Clickjacking protection" },
  { key: "x-content-type-options", label: "X-Content-Type-Options", desc: "Prevents MIME sniffing" },
  { key: "referrer-policy", label: "Referrer-Policy", desc: "Referrer control" },
  { key: "permissions-policy", label: "Permissions-Policy", desc: "Permissions control" },
];

function statusColor(code: number): string {
  if (code < 300) return "bg-green-500/15 text-green-400 border-green-500/30";
  if (code < 400) return "bg-blue-500/15 text-blue-400 border-blue-500/30";
  if (code < 500) return "bg-yellow-500/15 text-yellow-400 border-yellow-500/30";
  return "bg-red-500/15 text-red-400 border-red-500/30";
}

export default function HttpHeadersChecker() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<HeadersResult | null>(null);
  const [error, setError] = useState("");

  async function check() {
    const trimmed = url.trim();
    if (!trimmed) return;
    const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    setLoading(true);
    setResult(null);
    setError("");
    try {
      const res = await fetch(`/api/check-headers?url=${encodeURIComponent(withProtocol)}`);
      const data = await res.json();
      if (!res.ok) setError(data.error ?? "Failed to fetch headers");
      else setResult(data);
    } catch {
      setError("Connection error");
    } finally {
      setLoading(false);
    }
  }

  const headerEntries = result ? Object.entries(result.headers) : [];
  const presentSecurity = result ? SECURITY_HEADERS.filter((s) => s.key in result.headers) : [];
  const missingSecurity = result ? SECURITY_HEADERS.filter((s) => !(s.key in result.headers)) : [];

  return (
    <div className="space-y-6">
      <div className="flex gap-3">
        <div className="relative flex-1">
          <MdHttp className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-lg text-text-muted/50" />
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && check()}
            placeholder="https://example.com"
            className="w-full rounded-xl border border-border/30 bg-surface/60 py-3 pl-10 pr-4 text-sm text-text placeholder:text-text-muted/40 outline-none transition-colors focus:border-primary/50 focus:bg-surface/80"
          />
        </div>
        <button
          onClick={check}
          disabled={loading || !url.trim()}
          className="flex items-center gap-2 rounded-xl border border-primary/30 bg-primary/10 px-5 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary/20 disabled:opacity-40"
        >
          <FiSearch />
          {loading ? "Checking…" : "Check"}
        </button>
      </div>

      {error && (
        <div className="flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
          <FiAlertTriangle className="shrink-0" />
          {error}
        </div>
      )}

      {result && (
        <div className="space-y-5">
          <div className="flex flex-wrap gap-3">
            <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-sm font-bold ${statusColor(result.status)}`}>
              {result.status} {result.statusText}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border/25 bg-surface/50 px-3 py-1 text-sm text-text-muted">
              <FiClock className="text-xs" />{result.responseTime} ms
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border/25 bg-surface/50 px-3 py-1 text-sm text-text-muted">
              {headerEntries.length} headers
            </span>
          </div>

          <div className="rounded-xl border border-border/20 bg-surface/40 p-4">
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-white">
              <FiShield className="text-primary" /> Security headers
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              {SECURITY_HEADERS.map((s) => {
                const present = s.key in result.headers;
                return (
                  <div key={s.key} className={`flex items-center gap-2 rounded-lg px-3 py-2 text-xs ${present ? "bg-green-500/10" : "bg-red-500/10"}`}>
                    {present ? <FiCheckCircle className="shrink-0 text-green-400" /> : <FiXCircle className="shrink-0 text-red-400" />}
                    <div>
                      <p className={`font-semibold ${present ? "text-green-300" : "text-red-300"}`}>{s.label}</p>
                      <p className="text-text-muted/60">{s.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
            <p className="mt-3 text-xs text-text-muted/50">
              {presentSecurity.length}/6 security headers present · {missingSecurity.length} missing
            </p>
          </div>

          <div className="rounded-xl border border-border/20 bg-surface/40 overflow-hidden">
            <div className="border-b border-border/20 px-4 py-3 text-sm font-semibold text-white">All headers</div>
            <div className="divide-y divide-border/10">
              {headerEntries.map(([key, value]) => (
                <div key={key} className="flex flex-col gap-0.5 px-4 py-2.5 hover:bg-surface/60 sm:flex-row sm:gap-4">
                  <span className="w-full shrink-0 font-mono text-xs font-semibold text-primary sm:w-56">{key}</span>
                  <span className="break-all font-mono text-xs text-text-muted/80">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {!result && !loading && !error && (
        <div className="py-12 text-center text-sm text-text-muted/40">
          Enter a URL and click Check to see the HTTP headers
        </div>
      )}
    </div>
  );
}
