import type { Metadata } from "next";
import "@fontsource/ibm-plex-sans-arabic";
import "./globals.css";

export const metadata: Metadata = {
  title: "A/B Testing Gambler",
  description: "اختبارك الحقيقي في الـ A/B Testing. نسختين. موقع حقيقي. داتا فعلية. اختار صح… أو اخسر الرهان.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className="antialiased bg-background text-foreground font-sans">
        {children}
      </body>
    </html>
  );
}
