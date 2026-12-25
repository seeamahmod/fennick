import type { Guide } from "../data/guides";
import { photos } from "../data/photos";
import { ClockIcon } from "./icons";
import { Photo } from "./Photo";
import { Tag, TextLink } from "./ui";

export const GuideMeta = ({ guide }: { guide: Guide }) => (
  <p className="flex items-center gap-3">
    <Tag>{guide.category}</Tag>
    <span className="t-small flex items-center gap-1.5 whitespace-nowrap text-muted">
      <ClockIcon size={16} />
      {guide.minutes} min read
    </span>
  </p>
);

/** Large card: photo on top, summary below. */
export function FeaturedGuide({ guide }: { guide: Guide }) {
  const portrait = photos[guide.photo].height > photos[guide.photo].width;
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-3xl bg-white">
      <div data-parallax-img="0.94" className="relative h-[260px] overflow-hidden md:h-[360px]">
        <Photo name={guide.photo} alt={guide.alt} sizes="(min-width: 1024px) 660px, 100vw" className={portrait ? "object-[50%_12%]" : ""} />
      </div>
      <div className="flex grow flex-col items-start gap-4 p-6 md:p-8">
        <GuideMeta guide={guide} />
        <h3 className="max-w-[524px] text-2xl/8 font-semibold tracking-[-0.02em] md:text-[28px]/9">{guide.title}</h3>
        <p className="max-w-[524px] text-muted">{guide.summary}</p>
        <TextLink to={`/guides/${guide.slug}`} className="mt-auto">
          {guide.linkLabel}
        </TextLink>
      </div>
    </article>
  );
}

/** Row card: photo on the left, title and link on the right. In a rail, phones also show the summary because cards share one height. */
export function GuideRow({ guide, inRail = false }: { guide: Guide; inRail?: boolean }) {
  return (
    <article className="flex h-full flex-col gap-2 rounded-3xl bg-white p-3 sm:flex-row sm:gap-6 md:p-4">
      <div data-parallax-img="0.96" className="relative h-[220px] shrink-0 overflow-hidden rounded-2xl sm:h-[278px] sm:w-[220px]">
        <Photo name={guide.photo} alt={guide.alt} sizes="(min-width: 640px) 420px, 100vw" className="object-[50%_8%]" />
      </div>
      <div className="flex grow flex-col items-start justify-between gap-6 p-3 sm:py-4 sm:pr-4 sm:pl-0">
        <div className="flex max-w-[296px] flex-col gap-4">
          <GuideMeta guide={guide} />
          <h3 className="t-title">{guide.title}</h3>
          {inRail && <p className="text-muted sm:hidden">{guide.summary}</p>}
        </div>
        <TextLink to={`/guides/${guide.slug}`}>{guide.linkLabel}</TextLink>
      </div>
    </article>
  );
}
