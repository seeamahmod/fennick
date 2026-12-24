import { BellIcon, FileContentIcon, PercentageIcon, ReceiptIcon } from "./icons";

const activity = [
  { Icon: FileContentIcon, title: "Thistle Studio", note: "Invoice #0147", amount: "+£2,400.00" },
  { Icon: PercentageIcon, title: "Tax pot", note: "24% auto", amount: "−£576.00" },
  { Icon: ReceiptIcon, title: "New Covent Garden", note: "Stock & materials", amount: "−£86.20" },
];

/** Drawing of the app's first screen. */
export function PhoneScreen({ className = "" }: { className?: string }) {
  return (
    <div role="img" aria-label="Drawing of the Fennick app showing £4,186.40 safe to spend and three recent transactions" className={`w-[300px] max-w-full rounded-[44px] bg-ink p-2.5 shadow-float ${className}`}>
      <div className="flex flex-col gap-4 rounded-[36px] bg-sand px-5 pt-5 pb-6 text-ink">
        <p className="t-small flex items-center justify-between font-medium">
          Good morning, Mairi <BellIcon />
        </p>
        <div className="rounded-3xl bg-white p-5">
          <p className="t-small font-medium text-muted">Safe to spend</p>
          <p className="mt-1 text-4xl/11 font-semibold tracking-[-0.04em]">£4,186.40</p>
          <div className="mt-4 flex h-2.5 gap-1">
            <span className="w-[41%] rounded bg-ink" />
            <span className="w-[42%] rounded bg-orange" />
            <span className="grow rounded bg-line" />
          </div>
          <p className="mt-3 flex justify-between text-xs/4 text-muted">
            <span>Yours</span>
            <span>Tax</span>
            <span>Bills</span>
          </p>
        </div>
        <ul className="flex flex-col gap-3">
          {activity.map(({ Icon, title, note, amount }) => (
            <li key={title} className="flex items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white">
                <Icon />
              </span>
              <span className="t-small min-w-0 grow">
                <span className="block truncate font-semibold">{title}</span>
                <span className="block text-muted">{note}</span>
              </span>
              <span className="t-small font-semibold whitespace-nowrap">{amount}</span>
            </li>
          ))}
        </ul>
        <span className="rounded-full bg-ink py-3.5 text-center font-semibold text-white">New invoice</span>
      </div>
    </div>
  );
}
