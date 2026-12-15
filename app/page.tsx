import { Hero } from "@/components/Hero";
import { TrustBar } from "@/components/TrustBar";
import { HolidaySpecial } from "@/components/HolidaySpecial";
import { Services } from "@/components/Services";
import { Special } from "@/components/Special";
import { MensCare } from "@/components/MensCare";
import { EclatBelleve } from "@/components/EclatBelleve";
import { AboutUs } from "@/components/AboutUs";
import { Locations } from "@/components/Locations";
import { Faq } from "@/components/Faq";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <HolidaySpecial />
      <Services />
      <Special />
      <MensCare />
      <EclatBelleve />
      <AboutUs />
      <Locations />
      <Faq />
    </>
  );
}
