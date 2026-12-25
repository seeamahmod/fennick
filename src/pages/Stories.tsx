import { Link } from "react-router-dom";
import { ArrowUpRightIcon } from "../components/icons";
import { PageTop } from "../components/Page";
import { Photo } from "../components/Photo";
import { Words } from "../components/Words";
import { stories } from "../data/stories";
import { AppCta } from "../sections/AppCta";

/** Alternating wide rows: photo, then the story in the person's own words. */
export const StoriesPage = () => (
  <>
    <PageTop className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
      <Words as="h1" text="Freelancer stories from Glasgow to Brighton" className="t-h1 max-w-[800px]" />
      <p className="t-lead text-muted lg:w-[380px] lg:shrink-0">Eight people, eight trades and one thing in common: money admin was the part of the job they liked least.</p>
    </PageTop>
    <section className="pb-16 lg:pb-30">
      <ul className="wrap flex flex-col gap-4 md:gap-6">
        {stories.map((s, i) => (
          <li key={s.slug}>
            <article className="group relative grid overflow-hidden rounded-3xl bg-white md:grid-cols-2">
              <div data-parallax-img="0.94" className={`relative h-[360px] overflow-hidden md:h-[520px] ${i % 2 ? "md:order-2" : ""}`}>
                <Photo name={s.photo} alt={s.alt} sizes="(min-width: 768px) 680px, 100vw" className="object-[50%_8%]" priority={i === 0} />
              </div>
              <div className="flex flex-col justify-between gap-10 p-6 md:p-10 lg:p-14">
                <p className="t-small font-medium text-muted">{s.role}</p>
                <div>
                  <h2 className="t-h3">
                    <Link to={`/stories/${s.slug}`} className="after:absolute after:inset-0">
                      {s.title}
                    </Link>
                  </h2>
                  <p className="t-lead mt-4 text-muted">{s.intro}</p>
                </div>
                <div className="flex items-end justify-between gap-6">
                  <p className="t-title text-balance text-ember">{s.metric}</p>
                  <span aria-hidden="true" className="grid size-13 shrink-0 place-items-center rounded-full bg-ink text-white transition-colors duration-500 group-hover:bg-orange">
                    <ArrowUpRightIcon size={20} />
                  </span>
                </div>
              </div>
            </article>
          </li>
        ))}
      </ul>
      <p className="wrap t-small mt-8 text-muted">
        <span className="block max-w-[640px]">These stories were written for a concept website. The people and businesses in them are fictional.</span>
      </p>
    </section>
    <AppCta />
  </>
);
