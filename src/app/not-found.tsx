import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-content-center justify-items-center gap-4 px-6 text-center">
      <p className="font-mono text-cyan">Exception in thread &quot;main&quot;</p>
      <h1 className="text-7xl font-bold gradient-text sm:text-9xl">404</h1>
      <p className="max-w-md text-muted">PageNotFoundException: the page you asked for does not exist or has moved.</p>
      <Link href="/" className="btn btn-primary">Back to home</Link>
    </main>
  );
}
