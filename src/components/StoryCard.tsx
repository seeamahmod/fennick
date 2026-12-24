import { Link } from "react-router-dom";
import type { Story } from "../data/stories";
import { TrendUpIcon } from "./icons";
import { Photo } from "./Photo";

export function StoryCard({ story, className = "" }: { story: Story; className?: string }) {
  return (
    <article className={`group relative flex h-[520px] flex-col justify-between overflow-hidden rounded-3xl p-6 text-white md:h-[560px] md:p-7 ${className}`}>
      <div data-parallax-img="0.94" className="absolute inset-0">
        <Photo name={story.photo} alt={story.alt} sizes="(min-width: 1024px) 460px, 90vw" className="object-top" />
      </div>
      <div className="absolute inset-x-0 bottom-0 h-[400px] bg-linear-to-b from-ink/0 via-ink/50 via-45% to-ink/86" />
      <p className="t-small relative flex items-center gap-2 self-start rounded-[20px] bg-white px-3.5 py-2 font-semibold text-ink">
        <TrendUpIcon size={16} className="text-orange" />
        {story.metric}
      </p>
      <div className="relative flex max-w-[328px] flex-col gap-5">
        <blockquote className="text-[22px]/[30px] font-medium tracking-[-0.01em]">“{story.quote}”</blockquote>
        <p className="flex flex-col gap-0.5">
          <Link to={`/stories/${story.slug}`} className="font-semibold after:absolute after:-inset-[600px]" aria-label={`Read ${story.name}'s story`}>
            <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0_1px] bg-[position:0_100%] bg-no-repeat transition-[background-size] duration-500 ease-out-soft group-hover:bg-[length:100%_1px]">
              {story.name}
            </span>
          </Link>
          <span className="t-small text-white/80">{story.role}</span>
        </p>
      </div>
    </article>
  );
}
