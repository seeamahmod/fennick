import { useId, useState, type FormEvent } from "react";
import { CheckIcon } from "../components/icons";
import { Photo } from "../components/Photo";
import { Button, Eyebrow, TextLink } from "../components/ui";
import { Words } from "../components/Words";
import { isUkMobile } from "../lib/validate";

const reassurance = ["No credit check", "Free plan forever", "Cancel any time"];

/** Orange call to action. On the home page it carries the section number from the design. */
export function AppCta({ section }: { section?: string }) {
  return (
    <section data-section={section} className="pb-16 lg:pb-30">
      <div className="wrap">
        <div className="relative flex flex-col items-center gap-6 overflow-hidden rounded-3xl bg-orange px-5 py-16 text-center md:px-10 lg:gap-7 lg:py-26">
          <Eyebrow no={section ? "08" : undefined} tone="on-orange">
            Get started
          </Eyebrow>
          <Words text={"Open a free freelance\naccount in 8 minutes"} className="t-h2" />
          <p className="t-lead max-w-[540px] text-ink/80">
            No paperwork, no branch visit and no monthly fee on the Free plan. Pop in your number and we will text you the app.
          </p>
          <PhoneForm />
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-3">
            {reassurance.map((r) => (
              <li key={r} className="t-small flex items-center gap-2 font-medium">
                <CheckIcon />
                {r}
              </li>
            ))}
          </ul>
          <div data-parallax="1.15" className="absolute bottom-12 left-12 hidden h-64 w-50 overflow-hidden rounded-3xl xl:block">
            <Photo name="isla" alt="Isla in her pottery studio looking at her phone" sizes="200px" />
          </div>
          <div data-parallax="0.85" className="absolute top-12 right-12 hidden h-64 w-50 overflow-hidden rounded-3xl xl:block">
            <Photo name="kenji" alt="Kenji on his sofa using the Fennick app" sizes="390px" className="object-[42%_50%]" />
          </div>
        </div>
      </div>
    </section>
  );
}

function PhoneForm() {
  const id = useId();
  const [number, setNumber] = useState("");
  const [state, setState] = useState<"idle" | "error" | "done">("idle");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setState(isUkMobile(number) ? "done" : "error");
  };

  return (
    <form noValidate onSubmit={submit} className="w-full max-w-[480px]">
      <div className="flex flex-col gap-1 rounded-[30px] bg-white p-1 ring-ink has-[input:focus-visible]:ring-2 sm:flex-row sm:items-center">
        <label htmlFor={id} className="flex h-13 grow items-center gap-2.5 pl-5 sm:pl-4">
          <span className="font-medium">+44</span>
          <span className="sr-only">Your UK mobile number</span>
          <input
            id={id}
            type="tel"
            inputMode="tel"
            autoComplete="tel-national"
            placeholder="Your mobile number"
            value={number}
            onChange={(e) => {
              setNumber(e.target.value);
              setState("idle");
            }}
            aria-invalid={state === "error"}
            aria-describedby={`${id}-result`}
            className="h-full w-full min-w-0 bg-transparent outline-none placeholder:text-muted"
          />
        </label>
        <Button type="submit">Text me the app</Button>
      </div>
      <p id={`${id}-result`} role="status" className="t-small mt-3 font-medium empty:mt-0">
        {state === "error" && "Enter a UK mobile number, for example 7700 900123."}
        {state === "done" && (
          <>
            Demo form: nothing was sent, and your number was not stored. There is no real app.{" "}
            <TextLink to="/download" className="underline">
              See what it would look like
            </TextLink>
          </>
        )}
      </p>
    </form>
  );
}
