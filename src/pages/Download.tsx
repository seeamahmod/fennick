import { ConceptNotice } from "../components/ConceptNotice";
import { AppleIcon, MobileIcon } from "../components/icons";
import { PageTop, Section } from "../components/Page";
import { PhoneScreen } from "../components/PhoneScreen";
import { Button, TextLink } from "../components/ui";
import { Words } from "../components/Words";

const screens = [
  { title: "Home answers one question", body: "What can I spend today? Tax and bills are already taken off." },
  { title: "Invoices start from the last one", body: "Same client, same work, new date. Change a line and send it." },
  { title: "The camera is one swipe away", body: "Receipts are easiest while you are still at the till." },
  { title: "Dark workshops, bright markets", body: "High contrast and large targets, so it works with gloves on or in the sun." },
];

const systems = [
  { name: "iPhone", Icon: AppleIcon, needs: "Designed for iOS 17 and later" },
  { name: "Android", Icon: MobileIcon, needs: "Designed for Android 11 and later" },
];

export const Download = () => (
  <>
    <PageTop tone="ink" className="grid items-center gap-14 lg:grid-cols-[1fr_440px] lg:gap-20">
      <div className="flex flex-col items-start gap-6">
        <Words as="h1" text="The Fennick app, as it would be" className="t-h1" />
        <p className="t-lead max-w-[560px] text-stone">Your account, invoices, tax pot and receipts on one phone. This page shows the design of the app.</p>
        <ConceptNotice tone="dark">There is no real app to download. If you find one called Fennick in a store, it has nothing to do with this site.</ConceptNotice>
        <ul className="flex flex-wrap gap-x-8 gap-y-4">
          {systems.map(({ name, Icon, needs }) => (
            <li key={name} className="flex items-center gap-3">
              <Icon size={24} />
              <span>
                <span className="block font-semibold">{name}</span>
                <span className="t-small block text-stone">{needs}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
      <PhoneScreen className="mx-auto" />
    </PageTop>
    <Section>
      <Words text="Four ideas behind the screens" className="t-h2" />
      <ul data-stagger className="mt-12 grid gap-x-16 md:grid-cols-2">
        {screens.map((s) => (
          <li key={s.title} className="border-t-2 border-line py-8">
            <h3 className="t-title">{s.title}</h3>
            <p className="t-lead mt-2 max-w-[480px] text-muted">{s.body}</p>
          </li>
        ))}
      </ul>
      <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
        <Button to="/tax-calculator">Use the tax calculator</Button>
        <TextLink to="/invoicing#builder">Try the invoice builder</TextLink>
      </div>
    </Section>
  </>
);
