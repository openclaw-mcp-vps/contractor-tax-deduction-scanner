import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TaxScan – Scan Receipts for Missed Tax Deductions",
  description: "AI-powered receipt scanning and expense categorization for freelancers and independent contractors. Find every missed deduction automatically."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="62976735-b887-4b68-b353-2d52ce41f8b4"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
