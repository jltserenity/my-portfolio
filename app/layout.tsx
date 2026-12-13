import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const satoshi = localFont({
  src: [
    { path: "../public/fonts/Satoshi-Variable.woff2", style: "normal" },
    { path: "../public/fonts/Satoshi-VariableItalic.woff2", style: "italic" },
  ],
  variable: "--font-satoshi",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Jonard Tirol — Senior Product Designer & Builder",
  description:
    "Senior Product Designer with 10+ years of experience, designing tools that make the law feel human. Based in Manila, Philippines.",
  openGraph: {
    title: "Jonard Tirol — Senior Product Designer & Builder",
    description:
      "Senior Product Designer with 10+ years of experience, designing tools that make the law feel human.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Jonard Tirol — Senior Product Designer & Builder",
    description:
      "Senior Product Designer with 10+ years of experience, designing tools that make the law feel human.",
  },
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafaf8" },
    { media: "(prefers-color-scheme: dark)", color: "#1c1917" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${satoshi.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
