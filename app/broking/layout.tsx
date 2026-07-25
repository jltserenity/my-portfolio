import type { Metadata } from "next";
import { Roboto } from "next/font/google";

/** Origin's primary font. Weights map to the guide's hierarchy:
 *  300 Light (headings), 400 Regular (body/UI), 500 Medium (emphasis, buttons). */
const roboto = Roboto({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-roboto",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Broking — Design System | Jonard Tirol",
  description:
    "Broking: a dark UI design system for insurance brokers and underwriters. A refined recreation from Jonard Tirol's design portfolio.",
};

/**
 * Applies the Broking dark theme to the whole /broking subtree. The
 * `.broking` scope swaps the canvas, foreground and font without touching
 * the light-themed portfolio landing page.
 */
export default function BrokingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className={`broking ${roboto.variable} min-h-screen`}>{children}</div>;
}
