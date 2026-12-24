import { Accordion } from "../components/Accordion";
import { ChatBubbleIcon } from "../components/icons";
import { CenterHeader, TextLink } from "../components/ui";
import { homeFaqs } from "../data/home";

export function Faq() {
  return (
    <section data-section="09" className="section-tight">
      <div className="wrap flex flex-col gap-10 lg:gap-14">
        <CenterHeader no="07" eyebrow="FAQ" title="Questions freelancers ask before switching" width="max-w-[760px]" />
        <div data-reveal className="mx-auto w-full max-w-[840px]">
          <Accordion items={homeFaqs} />
        </div>
        <div className="mx-auto flex flex-col items-center gap-4 text-center lg:flex-row lg:text-left">
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white">
            <ChatBubbleIcon />
          </span>
          <p className="text-muted">Still have a question? Our Glasgow team replies in the app, 7 days a week.</p>
          <TextLink to="/contact">Chat with us</TextLink>
        </div>
      </div>
    </section>
  );
}
