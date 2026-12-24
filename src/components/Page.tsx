import type { ReactNode } from "react";

const tones = { sand: "", ink: "bg-ink text-white", peach: "bg-peach", white: "bg-white" };

/** First section of an inner page. Clears the fixed header. */
export const PageTop = ({ children, tone = "sand", className = "" }: { children: ReactNode; tone?: keyof typeof tones; className?: string }) => (
  <section className={`pt-28 pb-16 md:pt-32 lg:pt-40 lg:pb-24 ${tones[tone]}`}>
    <div className={`wrap ${className}`}>{children}</div>
  </section>
);

export const Section = ({ children, tone = "sand", className = "", id }: { children: ReactNode; tone?: keyof typeof tones; className?: string; id?: string }) => (
  <section id={id} className={`section-y scroll-mt-0 ${tones[tone]}`}>
    <div className={`wrap ${className}`}>{children}</div>
  </section>
);
