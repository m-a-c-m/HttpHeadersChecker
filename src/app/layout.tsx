import type { Metadata } from "next";
import "./globals.css";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://miguelacm.es/tools/http-headers";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "HTTP Headers Checker — Free Online Tool", template: "%s | HTTP Headers Checker" },
  description: "Analyze HTTP response headers of any URL instantly. Check status code, response time and security headers: HSTS, CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy. Free, no sign-up.",
  keywords: ["http headers checker", "check http headers", "security headers", "hsts checker", "csp checker", "cabeceras http", "verificar cabeceras", "http header analyzer"],
  authors: [{ name: "Miguel Ángel Colorado Marin", url: "https://miguelacm.es" }],
  creator: "Miguel Ángel Colorado Marin",
  openGraph: {
    title: "HTTP Headers Checker — Free Online Tool",
    description: "Analyze HTTP headers of any URL. Status code, response time and security headers analysis. Free, no sign-up. By MACM.",
    url: SITE_URL,
    siteName: "HTTP Headers Checker — MACM",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "HTTP Headers Checker — Free Online Tool",
    description: "Analyze HTTP headers instantly. Security analysis included. By MACM · miguelacm.es",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="author" href="https://miguelacm.es" />
        <meta name="author" content="Miguel Ángel Colorado Marin" />
        <meta name="copyright" content="Miguel Ángel Colorado Marin — miguelacm.es" />
      </head>
      <body className="antialiased">
        {children}
        <footer className="pb-8 text-center text-xs text-text-muted/40">
          ⚡ by{" "}
          <a href="https://miguelacm.es" target="_blank" rel="noopener noreferrer"
            className="text-text-muted/60 transition-colors hover:text-text-muted underline-offset-2 hover:underline">
            MACM · miguelacm.es
          </a>
          {" · "}
          <a href="https://github.com/m-a-c-m/HttpHeadersChecker" target="_blank" rel="noopener noreferrer"
            className="text-text-muted/60 transition-colors hover:text-text-muted underline-offset-2 hover:underline">
            Open source
          </a>
        </footer>
      </body>
    </html>
  );
}
