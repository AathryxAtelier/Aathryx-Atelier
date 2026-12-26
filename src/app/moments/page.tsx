import type { Metadata } from "next";
import { Brief } from "@/components/brief";
import { Footer } from "@/components/footer";
import { PageHeader } from "@/components/page-header";
import { PhotoGrid } from "@/components/photo-grid";
import { momentPhotos } from "@/data/photos";

export const metadata: Metadata = {
  title: "Moments",
  description: "What happens between the takes, by Aathryx Atelier.",
  alternates: { canonical: "/moments" },
};

export default function MomentsPage() {
  return (
    <>
      <main>
        <PageHeader title="Moments">
          Not every moment is meant to be planned. Some are simply noticed.
        </PageHeader>
        <PhotoGrid photos={momentPhotos} label="Moments" eager />
        <Brief />
      </main>
      <Footer />
    </>
  );
}
