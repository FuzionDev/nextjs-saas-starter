import type { Metadata } from "next";
import { Suspense } from "react";
import { Header } from "@/components/header";
import "./globals.css";

export const metadata: Metadata = {
  title: "SaaS Starter",
  description: "Next.js + TypeScript + PostgreSQL starter with sessions, roles, i18n and Docker.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col font-sans">
        <Suspense fallback={<div className="h-[57px] border-b" />}>
          <Header />
        </Suspense>
        <main className="flex flex-1 flex-col px-6 py-12">
          <Suspense>{children}</Suspense>
        </main>
      </body>
    </html>
  );
}
