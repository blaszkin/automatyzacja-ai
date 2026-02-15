import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Automatyzacja AI dla Firm | WeblyStudio",
  description:
    "Automatyzuję powtarzalne procesy w Twojej firmie — chatboty AI, automatyczne wyceny, integracje. Oszczędź 10-20h tygodniowo.",
  openGraph: {
    title: "Automatyzacja AI dla Firm | WeblyStudio",
    description:
      "Chatboty AI, automatyczne wyceny, integracje — oszczędź 10-20h tygodniowo.",
    locale: "pl_PL",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl">
      <body className="antialiased overflow-x-hidden">{children}</body>
    </html>
  );
}
