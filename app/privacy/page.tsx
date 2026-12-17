import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacyverklaring - ForConnect",
  description: "Privacyverklaring en cookieverklaring van ForConnect.",
};

// Bewaartermijn gespreksopnames: invullen zodra bevestigd, de regel verschijnt dan automatisch.
const RECORDING_RETENTION: string | null = "maximaal 60 dagen";

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#020617] text-gray-200">
      <div className="mx-auto max-w-3xl px-6 py-12 leading-relaxed">
        <Link href="/" className="text-sm text-[#00F0FF] hover:underline">
          &larr; Terug naar de website
        </Link>
        <h1 className="mt-6 text-3xl font-bold text-white">Privacyverklaring ForConnect</h1>
        <p className="mt-2 text-sm text-gray-400">Laatst bijgewerkt: 17 december 2026.</p>
        <p className="mt-4">
          ForConnect, Willem Barendszstraat 6 C, 6828 ZK Arnhem, KvK 42126595,{" "}
          <a className="text-[#00F0FF]" href="mailto:info@forconnect.nl">info@forconnect.nl</a>.
        </p>

        <h2 className="mt-8 text-xl font-semibold text-white">Onze rollen</h2>
        <p className="mt-2">
          Voor bezoekers van deze website, demo-aanvragen en zakelijke contacten zijn wij verantwoordelijke. Voor
          bellers van onze klanten (praktijken) zijn wij verwerker; daarvoor geldt de privacyverklaring van de
          praktijk en onze verwerkersovereenkomst.
        </p>

        <h2 className="mt-8 text-xl font-semibold text-white">Gegevens, doel en bewaartermijn</h2>
        <ul className="mt-2 list-disc space-y-2 pl-6">
          <li>
            Naam, praktijknaam, e-mail, telefoonnummer en bericht: om uw demo- of contactverzoek te beantwoorden.
            Maximaal 12 maanden na het laatste contact.
          </li>
          <li>
            Zakelijke benadering: alleen waar de wet dat toestaat. U kunt altijd bezwaar maken. Na bezwaar bewaren
            wij uw naam en contactgegevens alleen op een blokkeerlijst, zodat wij u niet opnieuw benaderen.
          </li>
          <li>
            Gespreksopnames: wij melden aan het begin van het gesprek dat het wordt opgenomen.
            {RECORDING_RETENTION ? ` Bewaartermijn: ${RECORDING_RETENTION}.` : ""}
          </li>
          <li>Klantadministratie: 7 jaar (wettelijke bewaarplicht).</li>
        </ul>

        <h2 className="mt-8 text-xl font-semibold text-white">Cookies</h2>
        <p className="mt-2">Wij gebruiken alleen functionele cookies.</p>

        <h2 className="mt-8 text-xl font-semibold text-white">Ontvangers</h2>
        <p className="mt-2">
          Verwerkers voor hosting, e-mail, telefonie, AI-spraakverwerking en workflowautomatisering. Een lijst met
          namen is op verzoek beschikbaar. De AI-spraakverwerker is gevestigd in de VS; doorgifte gebeurt op basis
          van standaardcontractbepalingen (SCC).
        </p>

        <h2 className="mt-8 text-xl font-semibold text-white">Uw rechten</h2>
        <p className="mt-2">
          U kunt inzage, correctie, verwijdering, beperking, overdracht en bezwaar vragen via{" "}
          <a className="text-[#00F0FF]" href="mailto:info@forconnect.nl">info@forconnect.nl</a>. Wij reageren
          binnen een maand. U kunt een klacht indienen bij de Autoriteit Persoonsgegevens.
        </p>

        <h2 className="mt-8 text-xl font-semibold text-white">Beveiliging</h2>
        <p className="mt-2">Versleuteling tijdens transport en opslag, en toegang alleen voor bevoegde personen.</p>

        <p className="mt-10 text-sm text-gray-400">
          ForConnect | KvK 42126595 | Willem Barendszstraat 6 C, 6828 ZK Arnhem | info@forconnect.nl | +31 6 3 44 83
          701
        </p>
      </div>
    </main>
  );
}
