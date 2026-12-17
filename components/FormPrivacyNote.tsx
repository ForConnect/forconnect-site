import Link from "next/link";

export default function FormPrivacyNote({ color = "#9ca3af" }: { color?: string }) {
  return (
    <p style={{ color, fontSize: 12, lineHeight: 1.5, margin: "4px 0 0" }}>
      Wij gebruiken uw gegevens alleen om uw verzoek te beantwoorden. Lees onze{" "}
      <Link href="/privacy" style={{ color: "inherit", textDecoration: "underline" }}>
        privacyverklaring
      </Link>
      .
    </p>
  );
}
