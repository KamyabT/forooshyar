import type { Metadata } from "next";
import QueryProvider from "@/providers/QueryProvider";
import "@fontsource-variable/vazirmatn";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    template: "%s | ForoshYar",
    default: "ForoshYar",
  },
  description: "Simple invoice generator",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
