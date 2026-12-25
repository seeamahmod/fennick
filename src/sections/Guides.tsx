import { FeaturedGuide, GuideRow } from "../components/GuideCard";
import { RailButtons, railStyle, useRail } from "../components/Rail";
import { SplitHeader, TextLink } from "../components/ui";
import { guides } from "../data/guides";

/** Large cards open and close the rail and fill a column alone. The rows between them sit two to a column, or one on phones. */
export function Guides() {
  const rail = useRail();
  return (
    <section data-section="08" className="section-y">
      <div className="wrap flex flex-col gap-10 lg:gap-14">
        <SplitHeader no="06" eyebrow="Guides" title="Freelance money guides for UK sole traders">
          <div className="flex shrink-0 items-center justify-between gap-6 lg:flex-col-reverse lg:items-end">
            <TextLink to="/guides">Browse all {guides.length} guides</TextLink>
            <RailButtons rail={rail} of="guides" />
          </div>
        </SplitHeader>
        <ul ref={rail.ref} className={`grid auto-cols-[84%] grid-flow-col sm:grid-rows-2 lg:auto-cols-[calc((100%-24px)/2)] ${railStyle}`}>
          {guides.map((g, i) => {
            const large = i === 0 || i === guides.length - 1;
            return (
              <li key={g.slug} className={`snap-start ${large ? "sm:row-span-2" : ""}`}>
                {large ? <FeaturedGuide guide={g} /> : <GuideRow guide={g} inRail />}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
