"use client";

import { useEffect } from "react";
import { site } from "@/data/site";

/** Replaces the whole document when the layout itself fails, so it styles itself. */
export default function GlobalError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "grid",
          placeContent: "center",
          justifyItems: "center",
          gap: 20,
          padding: 20,
          textAlign: "center",
          background: "#050505",
          color: "#f2f2f0",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <title>{`Something broke | ${site.name}`}</title>
        <h1 style={{ margin: 0, fontSize: 40 }}>We lost the light.</h1>
        <p style={{ margin: 0 }}>
          Something broke. Try again, or email{" "}
          <a href={`mailto:${site.email}`} style={{ color: "inherit" }}>
            {site.email}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => retry()}
          style={{ font: "inherit", padding: "14px 24px", border: 0, borderRadius: 99, background: "#f2f2f0", color: "#050505", cursor: "pointer" }}
        >
          Try again
        </button>
      </body>
    </html>
  );
}
