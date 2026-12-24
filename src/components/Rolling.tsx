const DIGITS = "0123456789";

/** A figure whose digits roll to their new value. Screen readers get the plain text. */
export function Rolling({ value, className = "" }: { value: string; className?: string }) {
  const chars = [...value];
  return (
    <span className={className}>
      <span className="sr-only">{value}</span>
      <span className="roll" aria-hidden="true">
        {chars.map((char, i) => {
          // Keys count from the right, so units stay units when the figure gains a digit.
          const key = chars.length - i;
          if (!DIGITS.includes(char)) return <span key={`${key}${char}`}>{char}</span>;
          return (
            <span key={key} className="roll-digit">
              <i>{char}</i>
              <b style={{ transform: `translateY(-${Number(char) * 10}%)` }}>
                {[...DIGITS].map((d) => (
                  <span key={d}>{d}</span>
                ))}
              </b>
            </span>
          );
        })}
      </span>
    </span>
  );
}
