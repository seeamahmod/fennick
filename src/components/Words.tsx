import { Fragment, type CSSProperties } from "react";

type Props = { text: string; as?: "h1" | "h2" | "h3" | "p"; className?: string; id?: string };

/** Heading whose words settle into place one after another. "\n" forces a line break from tablet up. */
export function Words({ text, as: Tag = "h2", className = "", id }: Props) {
  let i = 0;
  return (
    <Tag id={id} className={className} data-words={Tag === "h1" ? "now" : "scroll"}>
      {text.split("\n").map((line, l) => (
        <Fragment key={line}>
          {l > 0 && (
            <>
              {" "}
              <br className="hidden sm:block" />
            </>
          )}
          {line.split(" ").map((word, w) => (
            <Fragment key={`${word}${w}`}>
              {w > 0 && " "}
              <span className="word" style={{ "--i": i++ } as CSSProperties}>
                {word}
              </span>
            </Fragment>
          ))}
        </Fragment>
      ))}
    </Tag>
  );
}
