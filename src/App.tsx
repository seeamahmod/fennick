import { Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { legalPages } from "./data/legal";
import { About } from "./pages/About";
import { BusinessAccount } from "./pages/BusinessAccount";
import { Careers } from "./pages/Careers";
import { Complaints } from "./pages/Complaints";
import { Contact } from "./pages/Contact";
import { Download } from "./pages/Download";
import { Expenses } from "./pages/Expenses";
import { GuidePage } from "./pages/Guide";
import { GuidesPage } from "./pages/Guides";
import { Help } from "./pages/Help";
import { Home } from "./pages/Home";
import { Invoicing } from "./pages/Invoicing";
import { Legal } from "./pages/Legal";
import { LogIn } from "./pages/LogIn";
import { NotFound } from "./pages/NotFound";
import { OpenAccount } from "./pages/OpenAccount";
import { Press } from "./pages/Press";
import { PricingPage } from "./pages/Pricing";
import { SecurityPage } from "./pages/Security";
import { Status } from "./pages/Status";
import { StoriesPage } from "./pages/Stories";
import { StoryPage } from "./pages/Story";
import { TaxCalculatorPage } from "./pages/TaxCalculatorPage";
import { TaxPot } from "./pages/TaxPot";

export const App = () => (
  <Routes>
    <Route element={<Layout />}>
      <Route index element={<Home />} />
      <Route path="business-account" element={<BusinessAccount />} />
      <Route path="invoicing" element={<Invoicing />} />
      <Route path="tax-pot" element={<TaxPot />} />
      <Route path="expenses" element={<Expenses />} />
      <Route path="pricing" element={<PricingPage />} />
      <Route path="tax-calculator" element={<TaxCalculatorPage />} />
      <Route path="stories" element={<StoriesPage />} />
      <Route path="stories/:slug" element={<StoryPage />} />
      <Route path="guides" element={<GuidesPage />} />
      <Route path="guides/:slug" element={<GuidePage />} />
      <Route path="security" element={<SecurityPage />} />
      <Route path="help" element={<Help />} />
      <Route path="about" element={<About />} />
      <Route path="careers" element={<Careers />} />
      <Route path="press" element={<Press />} />
      <Route path="contact" element={<Contact />} />
      <Route path="status" element={<Status />} />
      <Route path="complaints" element={<Complaints />} />
      <Route path="download" element={<Download />} />
      <Route path="open-account" element={<OpenAccount />} />
      <Route path="log-in" element={<LogIn />} />
      {legalPages.map((p) => (
        <Route key={p.path} path={p.path} element={<Legal />} />
      ))}
      <Route path="*" element={<NotFound />} />
    </Route>
  </Routes>
);
