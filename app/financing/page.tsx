import type { Metadata } from "next";
import { CHERRY_URL } from "@/lib/data";
import { T } from "@/components/LocalizedText";

export const metadata: Metadata = {
  title: "0% Financing | La Belle Medspa",
  description: "Apply in 3 minutes for 0% financing on medspa treatments. No hard credit check, no hidden fees.",
};

export default function FinancingPage() {
  return (
    <div className="px-6 py-14 md:px-12 md:py-20">
      <h1 className="font-serif text-5xl font-medium text-plum md:text-6xl">
        <T en="0% financing available" es="Financiamiento al 0% disponible" />
      </h1>
      <p className="mt-3 max-w-2xl text-lg text-muted">
        <T
          en="Applying takes about 3 minutes to see if you qualify."
          es="Aplicar toma solo unos 3 minutos para ver si calificas."
        />
      </p>
      <ul className="mt-8 list-disc space-y-2 pl-5 text-lg">
        <li><T en="No hard credit check" es="Sin consulta dura de crédito (no afecta tu puntaje)" /></li>
        <li><T en="No hidden or extra fees" es="Sin cargos ocultos ni comisiones extra" /></li>
        <li><T en="You must be 18 or older" es="Debes ser mayor de 18 años" /></li>
        <li><T en="You need a bank-issued credit or debit card" es="Necesitas una tarjeta de crédito o débito bancaria" /></li>
      </ul>
      <a
        href={`${CHERRY_URL}?utm_source=website`}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-10 inline-block rounded-full bg-rose px-7 py-4 font-semibold text-white"
      >
        <T en="Apply for financing with Cherry" es="Aplicar a financiamiento con Cherry" />
      </a>
    </div>
  );
}
