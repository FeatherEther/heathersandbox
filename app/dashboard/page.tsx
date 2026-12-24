import type { Metadata } from "next";
import { Suspense } from "react";
import { auth, currentUser } from "@clerk/nextjs/server";

export const metadata: Metadata = { title: "Dashboard | heathersandbox" };

export default function DashboardPage() {
  return (
    <>
      <h1>Dashboard</h1>
      <Suspense fallback={<p>Loading…</p>}>
        <Greeting />
      </Suspense>
    </>
  );
}

async function Greeting() {
  // Sends signed-out visitors to /sign-in before any private content renders.
  await auth.protect();

  const user = await currentUser();
  const name =
    user?.firstName ?? user?.primaryEmailAddress?.emailAddress ?? "there";

  return <p>Hello, {name}. You are signed in.</p>;
}
