import { useParams } from "react-router-dom";
import { PageTop, Section } from "../components/Page";
import { Photo } from "../components/Photo";
import { StoryCard } from "../components/StoryCard";
import { Button, TextLink } from "../components/ui";
import { Words } from "../components/Words";
import { stories, storyBySlug } from "../data/stories";
import { NotFound } from "./NotFound";

export function StoryPage() {
  const story = storyBySlug(useParams().slug);
  if (!story) return <NotFound />;
  // The next three in the list, starting again from the top, so every story is linked from others.
  const at = stories.indexOf(story);
  const more = [1, 2, 3].map((n) => stories[(at + n) % stories.length]);
  const facts = [
    ["Trade", story.trade],
    ["Based in", story.city],
    ["Sole trader since", story.tradingSince],
    ["Plan", story.plan],
    ["Tax pot rate", story.potRate],
  ];

  return (
    <>
      <PageTop className="grid gap-10 lg:grid-cols-[520px_1fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="relative h-[460px] overflow-hidden rounded-3xl md:h-[600px] lg:h-[min(640px,calc(100vh-150px))]">
            <Photo name={story.photo} alt={story.alt} sizes="(min-width: 1024px) 520px, 100vw" className="object-[50%_8%]" priority />
          </div>
        </div>
        <article>
          <TextLink to="/stories" className="text-muted">
            All stories
          </TextLink>
          <Words as="h1" text={story.title} className="t-h1 mt-5" />
          <p className="t-lead mt-6 text-muted">{story.intro}</p>
          <dl className="mt-10 grid grid-cols-2 gap-x-6 border-y-2 border-line py-6 md:grid-cols-3">
            {facts.map(([k, v]) => (
              <div key={k} className="py-3">
                <dt className="t-small text-muted">{k}</dt>
                <dd className="font-semibold">{v}</dd>
              </div>
            ))}
            <div className="py-3">
              <dt className="t-small text-muted">Result</dt>
              <dd className="font-semibold text-balance text-ember">{story.metric}</dd>
            </div>
          </dl>
          {story.body.map((b, i) => (
            <section key={b.heading} className="mt-12">
              <h2 className="t-title">{b.heading}</h2>
              {b.text.map((t) => (
                <p key={t} className="t-lead mt-4 text-muted">
                  {t}
                </p>
              ))}
              {i === 0 && (
                <blockquote className="mt-10 rounded-3xl bg-peach p-6 md:p-10">
                  <p className="text-[clamp(1.5rem,1.1rem+1.4vw,2.25rem)] leading-[1.2] font-semibold tracking-[-0.02em]">“{story.quote}”</p>
                </blockquote>
              )}
            </section>
          ))}
        </article>
      </PageTop>

      <Section tone="ink">
        <div className="grid gap-10 lg:grid-cols-[440px_1fr] lg:gap-24">
          <div className="flex flex-col items-start gap-8">
            <Words text={`${story.name.split(" ")[0]}'s routine`} className="t-h2" />
            <Button to={story.feature.to} tone="white">
              {story.feature.label}
            </Button>
          </div>
          <dl>
            {story.week.map((w) => (
              <div key={w.when} className="grid gap-1 border-t-2 border-coal-line py-6 md:grid-cols-[200px_1fr] md:gap-6">
                <dt className="font-semibold">{w.when}</dt>
                <dd className="text-stone">{w.what}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section>
        <h2 className="t-h3">More freelancer stories</h2>
        <ul className="rail -mx-5 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 md:-mx-8 md:gap-6 md:px-8 lg:mx-0 lg:grid lg:grid-cols-3 lg:overflow-visible lg:px-0">
          {more.map((s) => (
            <li key={s.slug} className="w-[84%] shrink-0 snap-center sm:w-[384px] lg:w-auto">
              <StoryCard story={s} />
            </li>
          ))}
        </ul>
        <p className="t-small mt-8 max-w-[640px] text-muted">Written for a concept website. {story.name} and the business described are fictional.</p>
      </Section>
    </>
  );
}
