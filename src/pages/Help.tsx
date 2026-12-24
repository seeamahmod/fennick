import { useMemo, useState } from "react";
import { Accordion } from "../components/Accordion";
import { SearchIcon } from "../components/icons";
import { PageTop } from "../components/Page";
import { Button, Chip, TextLink } from "../components/ui";
import { Words } from "../components/Words";
import { helpItems, helpTopics, type HelpTopic } from "../data/help";

export function Help() {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState<HelpTopic | "All">("All");

  const found = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    return helpItems.filter((h) => (topic === "All" || h.topic === topic) && words.every((w) => `${h.topic} ${h.q} ${h.a}`.toLowerCase().includes(w)));
  }, [query, topic]);

  const groups = helpTopics.map((t) => ({ topic: t, items: found.filter((h) => h.topic === t) })).filter((g) => g.items.length);
  const reset = () => {
    setQuery("");
    setTopic("All");
  };

  return (
    <>
      <PageTop tone="peach" className="flex flex-col items-center text-center">
        <Words as="h1" text="How can we help?" className="t-h1" />
        <label className="mt-8 flex h-16 w-full max-w-[640px] items-center gap-4 rounded-full bg-white px-6 text-left ring-ink has-[input:focus-visible]:ring-2">
          <SearchIcon size={22} className="shrink-0" />
          <span className="sr-only">Search the help centre</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Try “lost card”"
            className="t-lead h-full w-full min-w-0 bg-transparent outline-none placeholder:text-muted"
          />
        </label>
        <div role="group" aria-label="Filter by topic" className="mt-6 flex flex-wrap justify-center gap-2">
          {(["All", ...helpTopics] as const).map((t) => (
            <Chip key={t} active={t === topic} onClick={() => setTopic(t)} on="sand">
              {t}
            </Chip>
          ))}
        </div>
      </PageTop>

      <section className="section-y">
        <div className="wrap">
          <p role="status" className="t-small font-medium text-muted">
            {found.length} {found.length === 1 ? "answer" : "answers"}
          </p>
          {groups.map((g) => (
            <div key={g.topic} className="mt-8 grid gap-6 lg:mt-12 lg:grid-cols-[320px_1fr] lg:gap-16">
              <h2 className="t-title lg:pt-6">{g.topic}</h2>
              <Accordion key={query + topic} items={g.items} initial={query && g === groups[0] ? 0 : null} />
            </div>
          ))}
          {!groups.length && (
            <div className="mt-8 flex flex-col items-start gap-5 rounded-3xl bg-white p-6 md:p-10">
              <h2 className="t-title">No answers for “{query.trim()}”</h2>
              <p className="text-muted">Check the spelling, or use one word instead of a sentence.</p>
              <Button onClick={reset}>Show every answer</Button>
            </div>
          )}
          <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t-2 border-line pt-8 md:flex-row md:items-center">
            <p className="t-lead">Looking for tax rules and not app questions?</p>
            <div className="flex flex-wrap gap-x-8 gap-y-3">
              <TextLink to="/guides">Read the guides</TextLink>
              <TextLink to="/contact">Contact us</TextLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
