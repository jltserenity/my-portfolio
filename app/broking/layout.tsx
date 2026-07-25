import type { Metadata } from "next";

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
  return <div className="broking min-h-screen">{children}</div>;
}
