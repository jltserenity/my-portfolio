import type { Metadata } from "next";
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
    "Senior Product Designer with 10+ years of experience crafting user-centered digital products. Now exploring the intersection of design and building. Based in Manila, Philippines.",
  openGraph: {
    title: "Jonard Tirol — Senior Product Designer & Builder",
    description:
      "Senior Product Designer with 10+ years of experience crafting user-centered digital products. Now exploring the intersection of design and building.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Jonard Tirol — Senior Product Designer & Builder",
    description:
      "Senior Product Designer with 10+ years of experience crafting user-centered digital products. Now exploring the intersection of design and building.",
  },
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
