import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { profile } from "@/data/portfolio";

export default function LegalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="wrap">
      <article className="mx-auto max-w-2xl py-12 md:py-20 [&_h1]:mb-8 [&_h1]:text-5xl [&_h2]:mt-9 [&_h2]:mb-3 [&_h2]:text-2xl">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm text-accent"
        >
          <ArrowLeft size={16} aria-hidden="true" /> Back to portfolio
        </Link>
        {children}
        <p className="mt-10 border-t border-border pt-6">
          Questions? Email{" "}
          <a
            className="break-words text-accent underline underline-offset-4"
            href={"mailto:" + profile.email}
          >
            {profile.email}
          </a>
          .
        </p>
      </article>
    </div>
  );
}
