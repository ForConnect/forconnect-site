import Link from "next/link";

export default function FormPrivacyNote({ color = "#9ca3af", lang = "nl" }: { color?: string; lang?: "nl" | "en" }) {
  return (
    <p style={{ color, fontSize: 12, lineHeight: 1.5, margin: "4px 0 0" }}>
      {lang === "en"
        ? "We only use your details to answer your request. Read our "
        : "Wij gebruiken uw gegevens alleen om uw verzoek te beantwoorden. Lees onze "}
      <Link href="/privacy" style={{ color: "inherit", textDecoration: "underline" }}>
        {lang === "en" ? "privacy statement (Dutch)" : "privacyverklaring"}
      </Link>
      .
    </p>
  );
}
