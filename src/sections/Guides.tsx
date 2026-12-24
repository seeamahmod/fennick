import { FeaturedGuide, GuideRow } from "../components/GuideCard";
import { SplitHeader, TextLink } from "../components/ui";
import { guides } from "../data/guides";

export function Guides() {
  const [featured, ...rest] = guides.slice(0, 3);
  return (
    <section data-section="08" className="section-y">
      <div className="wrap flex flex-col gap-10 lg:gap-14">
        <SplitHeader no="06" eyebrow="Guides" title="Freelance money guides for UK sole traders">
          <TextLink to="/guides" className="shrink-0">
            Browse all {guides.length} guides
          </TextLink>
        </SplitHeader>
        <div className="grid gap-4 md:gap-6 lg:grid-cols-2">
          <FeaturedGuide guide={featured} />
          <div className="grid gap-4 md:gap-6">
            {rest.map((g) => (
              <GuideRow key={g.slug} guide={g} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
