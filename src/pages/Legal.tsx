import { NavLink, useLocation } from "react-router-dom";
import { PageTop } from "../components/Page";
import { legalPages } from "../data/legal";
import { NotFound } from "./NotFound";

export function Legal() {
  const path = useLocation().pathname.replace(/\/+$/, "");
  const page = legalPages.find((p) => p.path === path);
  if (!page) return <NotFound />;
  return (
    <PageTop className="grid gap-10 lg:grid-cols-[280px_1fr] lg:gap-24">
      <nav aria-label="Legal pages" className="lg:sticky lg:top-28 lg:self-start">
        <ul className="flex flex-wrap gap-x-6 lg:flex-col">
          {legalPages.map((p) => (
            <li key={p.path}>
              <NavLink to={p.path} className={({ isActive }) => `flex min-h-11 items-center font-medium ${isActive ? "text-ink underline decoration-orange decoration-2 underline-offset-8" : "text-muted hover:text-ink"}`}>
                {p.title}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <article className="max-w-[760px]">
        <h1 className="t-h1">{page.title}</h1>
        <p className="t-small mt-4 text-muted">Last updated {page.updated}</p>
        <p className="t-title mt-8">{page.summary}</p>
        {page.sections.map((s) => (
          <section key={s.heading} className="mt-10 border-t-2 border-line pt-8">
            <h2 className="t-card">{s.heading}</h2>
            {s.text.map((t) => (
              <p key={t} className="mt-3 text-lg/7 text-muted">
                {t}
              </p>
            ))}
            {s.list && (
              <ul className="mt-4 flex list-disc flex-col gap-2 pl-5 text-lg/7 text-muted marker:text-orange">
                {s.list.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </article>
    </PageTop>
  );
}
