"use client";

import { useEffect } from "react";
import { Notice } from "@/components/notice";
import { whatsappLink } from "@/data/site";

export default function PageError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Notice title="We lost the light." line="Something on this page broke. Try again, or message us instead.">
      <button type="button" onClick={() => retry()} className="bg-bone text-ink hover:bg-(--light)">
        Try again
      </button>
      <a
        href={whatsappLink("Hi Aathryx Atelier! ")}
        target="_blank"
        rel="noopener noreferrer"
        className="border border-bone/30 hover:border-(--light)"
      >
        Message us on WhatsApp
      </a>
    </Notice>
  );
}
