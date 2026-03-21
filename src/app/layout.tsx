import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MedBill Shield — Fight Overcharged Medical Bills",
  description:
    "Analyze your medical bill against Medicare rates. Get state-specific legal protections and a professional dispute letter. Save thousands on hospital overcharges.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-900 antialiased">{children}</body>
    </html>
  );
}
