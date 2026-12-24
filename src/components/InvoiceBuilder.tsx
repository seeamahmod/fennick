import { useState } from "react";
import { poundsPence } from "../lib/format";
import { TextField } from "./Field";
import { LogoMark } from "./Logo";
import { Rolling } from "./Rolling";
import { Button, Chip } from "./ui";

const terms = [7, 14, 30];
/* Fixed example date, so the server and the browser print the same invoice. */
const issued = new Date(Date.UTC(2026, 11, 7));
const day = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const plusDays = (n: number) => day.format(new Date(issued.getTime() + n * 86_400_000));

const parseAmount = (v: string) => Number(v.replace(/[£,\s]/g, ""));

/** Fill in four things and the invoice writes itself. Nothing leaves the page. */
export function InvoiceBuilder() {
  const [client, setClient] = useState("Thistle Studio");
  const [work, setWork] = useState("Website copy, five pages");
  const [amount, setAmount] = useState("2400");
  const [due, setDue] = useState(14);
  const [checked, setChecked] = useState(false);
  const [done, setDone] = useState(false);

  const value = parseAmount(amount);
  const errors = {
    client: client.trim() ? "" : "Add the client's name.",
    work: work.trim() ? "" : "Say what the invoice is for.",
    amount: value > 0 && value < 1_000_000 ? "" : "Enter an amount between £1 and £999,999.",
  };
  const edit = (set: (v: string) => void) => (v: string) => {
    set(v);
    setDone(false);
  };

  return (
    <div className="grid gap-4 rounded-3xl bg-white p-3 md:p-4 lg:grid-cols-2">
      <form
        noValidate
        className="flex flex-col gap-5 p-4 md:p-8"
        onSubmit={(e) => {
          e.preventDefault();
          setChecked(true);
          setDone(!Object.values(errors).some(Boolean));
        }}
      >
        <TextField label="Client" value={client} onChange={edit(setClient)} error={checked ? errors.client : ""} maxLength={40} autoComplete="off" />
        <TextField label="What is it for?" value={work} onChange={edit(setWork)} error={checked ? errors.work : ""} maxLength={60} autoComplete="off" />
        <TextField label="Amount in pounds" value={amount} onChange={edit(setAmount)} error={checked ? errors.amount : ""} inputMode="decimal" autoComplete="off" />
        <fieldset>
          <legend className="t-small font-medium">Payment terms</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {terms.map((t) => (
              <Chip key={t} active={t === due} onClick={() => setDue(t)}>
                {t} days
              </Chip>
            ))}
          </div>
        </fieldset>
        <div className="mt-2 flex flex-col items-start gap-3">
          <Button type="submit">Finish invoice</Button>
          <p role="status" className="t-small font-medium empty:hidden">
            {done && "Your invoice looks ready. Demo form: nothing was sent or saved."}
          </p>
        </div>
      </form>

      <div className="flex items-center justify-center rounded-2xl bg-sand p-4 md:p-10">
        <div className="w-full max-w-[440px] rounded-2xl bg-white p-6 shadow-float md:p-8" aria-label="Invoice preview" role="group">
          <div className="flex items-start justify-between">
            <LogoMark size={36} />
            <p className="t-small text-right text-muted">
              <strong className="block font-semibold text-ink">Invoice #0147</strong>
              {plusDays(0)}
            </p>
          </div>
          <p className="t-small mt-8 text-muted">Bill to</p>
          <p className="t-card break-words">{client || "Client name"}</p>
          <div className="mt-6 flex justify-between gap-6 border-y-2 border-line py-4">
            <span className="min-w-0 break-words">{work || "Description"}</span>
            <span className="font-medium">{errors.amount ? "£0.00" : poundsPence(value)}</span>
          </div>
          <div className="mt-6 flex items-end justify-between gap-4">
            <p className="t-small text-muted">
              Due by
              <strong className="block font-semibold text-ink">{plusDays(due)}</strong>
            </p>
            <Rolling value={errors.amount ? "£0.00" : poundsPence(value)} className="t-amount" />
          </div>
          <p className="t-small mt-6 rounded-full bg-ink py-3 text-center font-semibold text-white">Pay by link or bank transfer</p>
        </div>
      </div>
    </div>
  );
}
