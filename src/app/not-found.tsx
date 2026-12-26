import type { Metadata } from "next";
import Link from "next/link";
import { Notice } from "@/components/notice";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <Notice title="Nothing to see here." line="Rare for us. This page doesn't exist, or it has moved.">
      <Link href="/" className="bg-bone text-ink hover:bg-(--light)">
        Go to the home page
      </Link>
      <Link href="/commercial" className="border border-bone/30 hover:border-(--light)">
        Watch the films
      </Link>
    </Notice>
  );
}
