import type { Metadata } from "next";
import { Brief } from "@/components/brief";
import { Footer } from "@/components/footer";
import { PageHeader } from "@/components/page-header";
import { PhotoGrid } from "@/components/photo-grid";
import { modelCollections } from "@/data/photos";

export const metadata: Metadata = {
  title: "Model",
  description: "Portraits, editorial and talent campaigns by Aathryx Atelier.",
  alternates: { canonical: "/model" },
};

export default function ModelPage() {
  return (
    <>
      <main>
        <PageHeader title="Model">
          Portraits, editorial and talent. Four people, four kinds of light.
        </PageHeader>
        {modelCollections.map(({ id, name, photos }, index) => (
          <section key={id} aria-labelledby={id} className="pb-[14vh]">
            <h2 id={id} className="headline gutter mb-8 text-[clamp(2.125rem,min(6.4vw,14svh),7rem)] md:mb-12">
              {name}
            </h2>
            <PhotoGrid photos={photos} label={`${name}, photographs`} eager={index === 0} />
          </section>
        ))}
        <Brief />
      </main>
      <Footer />
    </>
  );
}
