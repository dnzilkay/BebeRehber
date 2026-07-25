import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const baseUrl = new URL(`${protocol}://${host}`);

  return {
    metadataBase: baseUrl,
    title: "BebeRehber — Ebeveynliğin dijital rehberi",
    description:
      "Web, Android ve iOS istemcilerini ortak bir FastAPI backend üzerinde buluşturan çok platformlu ebeveyn rehberi.",
    icons: {
      icon: "/favicon.png",
      shortcut: "/favicon.png",
      apple: "/favicon.png",
    },
    openGraph: {
      title: "BebeRehber",
      description: "Ebeveynliğin dijital rehberi",
      type: "website",
      locale: "tr_TR",
      images: [
        {
          url: new URL("/og.png", baseUrl).toString(),
          width: 1200,
          height: 630,
          alt: "BebeRehber ürün ekosistemi",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "BebeRehber",
      description: "Ebeveynliğin dijital rehberi",
      images: [new URL("/og.png", baseUrl).toString()],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
