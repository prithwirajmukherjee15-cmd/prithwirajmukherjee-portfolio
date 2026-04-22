import { Link } from "wouter";
import { Layout } from "@/components/layout/Layout";

export default function NotFound() {
  return (
    <Layout>
      <div className="flex-1 flex flex-col items-center justify-center text-center px-6 pt-32 sm:pt-44 pb-20">
        <h1 className="font-serif text-[48px] font-bold mb-4" style={{ color: "var(--text)" }}>404</h1>
        <p className="text-[15px] mb-8" style={{ color: "var(--text-muted)" }}>
          This page doesn't exist or has been moved.
        </p>
        <Link href="/" className="btn-primary">Go home</Link>
      </div>
    </Layout>
  );
}
