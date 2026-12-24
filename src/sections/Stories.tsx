import { StoryCard } from "../components/StoryCard";
import { SplitHeader, Stars } from "../components/ui";
import { homeStories } from "../data/stories";

export function Stories() {
  return (
    <section data-section="05" className="section-y">
      <div className="wrap flex flex-col gap-10 lg:gap-14">
        <SplitHeader no="03" eyebrow="Freelancer stories" title="Loved by 120,000 freelancers across the UK">
          <div className="flex shrink-0 items-center gap-4">
            <p className="text-[3.5rem]/[3.75rem] font-semibold tracking-[-0.03em]">4.8</p>
            <div className="flex flex-col gap-1">
              <Stars />
              <p className="t-small text-muted">38,000 App Store reviews</p>
            </div>
          </div>
        </SplitHeader>
        <ul data-stagger className="rail -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 md:-mx-8 md:gap-6 md:px-8 lg:mx-0 lg:grid lg:grid-cols-3 lg:overflow-visible lg:px-0">
          {homeStories.map((s) => (
            <li key={s.slug} className="w-[84%] shrink-0 snap-center sm:w-[384px] lg:w-auto">
              <StoryCard story={s} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
