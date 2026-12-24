import { useMemo, useState } from "react";
import { FeaturedGuide, GuideRow } from "../components/GuideCard";
import { SearchIcon } from "../components/icons";
import { PageTop } from "../components/Page";
import { Button, Chip, TextLink } from "../components/ui";
import { Words } from "../components/Words";
import { categories, guides, type Category } from "../data/guides";

type Filter = Category | "All";
const filters: Filter[] = ["All", ...categories];

export function GuidesPage() {
  const [filter, setFilter] = useState<Filter>("All");
  const [query, setQuery] = useState("");

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return guides.filter((g) => (filter === "All" || g.category === filter) && (!q || `${g.title} ${g.summary} ${g.category}`.toLowerCase().includes(q)));
  }, [filter, query]);

  const browsing = filter === "All" && !query.trim();
  const list = browsing ? shown.slice(1) : shown;

  return (
    <>
      <PageTop>
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <Words as="h1" text="Money guides for UK sole traders" className="t-h1 max-w-[760px]" />
          <p className="t-lead text-muted lg:w-[400px] lg:shrink-0">
            Plain answers on tax, VAT and getting paid, with every figure checked against GOV.UK. This concept site publishes {guides.length} guides in full.
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-4 lg:mt-14 lg:flex-row lg:items-center lg:justify-between">
          <div role="group" aria-label="Filter by topic" className="rail -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:px-0">
            {filters.map((f) => (
              <Chip key={f} active={f === filter} onClick={() => setFilter(f)} on="sand">
                {f}
              </Chip>
            ))}
          </div>
          <label className="flex h-13 items-center gap-3 rounded-full bg-white px-5 ring-ink has-[input:focus-visible]:ring-2 lg:w-[360px]">
            <SearchIcon className="shrink-0" />
            <span className="sr-only">Search the guides</span>
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search the guides" className="h-full w-full min-w-0 bg-transparent outline-none placeholder:text-muted" />
          </label>
        </div>
        <h2 aria-live="polite" className="t-small mt-8 font-medium text-muted">
          {shown.length} {shown.length === 1 ? "guide" : "guides"}
        </h2>

        {shown.length ? (
          <div className="mt-4 grid gap-4 md:gap-6 lg:grid-cols-2">
            {browsing && (
              <div className="lg:row-span-2">
                <FeaturedGuide guide={guides[0]} />
              </div>
            )}
            {list.map((g) => (
              <GuideRow key={g.slug} guide={g} />
            ))}
          </div>
        ) : (
          <div className="mt-4 flex flex-col items-start gap-5 rounded-3xl bg-white p-6 md:p-10">
            <p className="t-title">Nothing matches “{query.trim()}”{filter !== "All" && ` in ${filter}`}</p>
            <p className="text-muted">Try a shorter word, or look through the help centre.</p>
            <div className="flex flex-wrap items-center gap-6">
              <Button
                onClick={() => {
                  setQuery("");
                  setFilter("All");
                }}
              >
                Show all guides
              </Button>
              <TextLink to="/help">Help centre</TextLink>
            </div>
          </div>
        )}
      </PageTop>
      <section className="pb-16 lg:pb-30">
        <div className="wrap">
          <div className="grid items-center gap-8 rounded-3xl bg-ink p-6 text-white md:p-14 lg:grid-cols-[1fr_auto]">
            <div>
              <Words text="Skip the reading, see your number" className="t-h2" />
              <p className="t-lead mt-4 max-w-[560px] text-stone">Drag to your expected profit and get your tax bill for the year, with the working shown.</p>
            </div>
            <Button to="/tax-calculator" tone="white" className="justify-self-start">
              Open the calculator
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
