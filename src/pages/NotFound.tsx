import { PageTop } from "../components/Page";
import { Button, TextLink } from "../components/ui";

export const NotFound = () => (
  <PageTop className="flex min-h-[60vh] flex-col items-start justify-center gap-6">
    <p aria-hidden="true" className="text-[clamp(6rem,3rem+14vw,15rem)] leading-[0.85] font-semibold tracking-[-0.06em]">
      £4.04
    </p>
    <h1 className="t-h2">This page is not in any of our pots</h1>
    <p className="t-lead max-w-[520px] text-muted">The address may have a typo, or the page has moved.</p>
    <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
      <Button to="/">Back to the start</Button>
      <TextLink to="/guides">Guides</TextLink>
      <TextLink to="/help">Help centre</TextLink>
    </div>
  </PageTop>
);
