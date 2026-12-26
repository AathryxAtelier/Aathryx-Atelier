import type { Metadata } from "next";
import { Brief } from "@/components/brief";
import { Footer } from "@/components/footer";
import { PageHeader } from "@/components/page-header";
import { PhotoGrid } from "@/components/photo-grid";
import { concertPhotos } from "@/data/photos";

export const metadata: Metadata = {
  title: "Concert",
  description: "Live, loud, unfiltered: concert photography by Aathryx Atelier.",
  alternates: { canonical: "/concert" },
};

export default function ConcertPage() {
  return (
    <>
      <main>
        <PageHeader title="Concert">
          Live, loud, unfiltered. The crowd, the lights, the one second nobody
          can ask for again.
        </PageHeader>
        <PhotoGrid photos={concertPhotos} label="Concert photographs" eager />
        <Brief />
      </main>
      <Footer />
    </>
  );
}
