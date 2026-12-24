import Link from "next/link";

export default function Home() {
  return (
    <>
      <h1>heathersandbox</h1>
      <p>
        Anyone can see this page. The dashboard is only for people who have
        signed in.
      </p>
      <Link href="/dashboard" className="button">
        Open the dashboard
      </Link>
    </>
  );
}
