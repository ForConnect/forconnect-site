import Link from "next/link";

export default function LegalFooter({ color = "#6b7280" }: { color?: string }) {
  return (
    <div style={{ color, fontSize: 12, lineHeight: 1.8, marginTop: 12 }}>
      <div>
        ForConnect | KvK 42126595 | Willem Barendszstraat 6 C, 6828 ZK Arnhem |{" "}
        <a href="mailto:info@forconnect.nl" style={{ color: "inherit" }}>info@forconnect.nl</a> |{" "}
        <a href="tel:+31634483701" style={{ color: "inherit" }}>+31 6 3 44 83 701</a>
      </div>
      <div>
        <Link href="/privacy" style={{ color: "inherit", textDecoration: "underline" }}>
          Privacyverklaring
        </Link>
      </div>
    </div>
  );
}
