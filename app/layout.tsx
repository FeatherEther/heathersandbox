import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ClerkProvider, Show, UserButton } from "@clerk/nextjs";
import "./globals.css";

export const metadata: Metadata = {
  title: "heathersandbox",
  description: "A small Next.js starter with Clerk sign-in",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <ClerkProvider
          signInUrl="/sign-in"
          signUpUrl="/sign-up"
          signInFallbackRedirectUrl="/dashboard"
          signUpFallbackRedirectUrl="/dashboard"
        >
          <header className="header">
            <Link href="/" className="brand">
              heathersandbox
            </Link>
            <nav className="nav">
              <Suspense>
                <Show when="signed-out">
                  <Link href="/sign-in">Sign in</Link>
                  <Link href="/sign-up" className="button">
                    Sign up
                  </Link>
                </Show>
                <Show when="signed-in">
                  <Link href="/dashboard">Dashboard</Link>
                  <UserButton />
                </Show>
              </Suspense>
            </nav>
          </header>
          <main className="main">{children}</main>
        </ClerkProvider>
      </body>
    </html>
  );
}
