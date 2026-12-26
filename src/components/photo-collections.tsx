import { PhotoGrid } from "@/components/photo-grid";
import type { Collection } from "@/data/photos";

/** A titled grid for each person or act. */
export function PhotoCollections({ collections }: { collections: Collection[] }) {
  return (
    <>
      {collections.map(({ id, name, photos }, index) => (
        <section key={id} aria-labelledby={id} className="pb-[14vh]">
          <h2 id={id} className="headline gutter mb-8 text-[clamp(2.125rem,min(6.4vw,14svh),7rem)] md:mb-12">
            {name}
          </h2>
          <PhotoGrid photos={photos} label={`${name}, photographs`} eager={index === 0} />
        </section>
      ))}
    </>
  );
}
