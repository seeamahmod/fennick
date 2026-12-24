import { AppCta } from "../sections/AppCta";
import { Calculator } from "../sections/Calculator";
import { Faq } from "../sections/Faq";
import { Features } from "../sections/Features";
import { Guides } from "../sections/Guides";
import { Hero } from "../sections/Hero";
import { Pricing } from "../sections/Pricing";
import { Security } from "../sections/Security";
import { Stories } from "../sections/Stories";
import { TrustFacts } from "../sections/TrustFacts";

export const Home = () => (
  <>
    <Hero />
    <TrustFacts />
    <Features />
    <Calculator />
    <Stories />
    <Pricing />
    <Security />
    <Guides />
    <Faq />
    <AppCta section="10" />
  </>
);
