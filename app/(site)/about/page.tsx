import Link from "next/link";
import { LegalPageContent, H2, P } from "@/components/sections/legal-page-content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  lang: "en",
  path: "/about",
  title: "About Build | Build",
  description: "How Build sources building materials for Saudi projects, prepares quotations and coordinates delivery to site.",
});

export default function AboutPage() {
  return (
    <LegalPageContent current="about" title="About Build">
      <H2>Project materials, from specification to site</H2>
      <P>Build supplies contractors and developers in Saudi Arabia. Send an item specification or a complete bill of quantities. We review availability with suppliers and arrange delivery once you approve the quotation.</P>
      <H2>What can I source?</H2>
      <P>For first fix, we source plumbing, electrical and HVAC materials. For finishes, we supply sanitaryware, lighting, tiles and coatings to your project specifications.</P>
      <Link className="reference-link" href="/#catalog">Browse the materials directory</Link>
      <H2>Before you approve</H2>
      <P>Check the quantities, dimensions, brands and delivery terms against your project schedule. Flag any site access requirements before confirming your order.</P>
      <H2>Delivery and after-sales</H2>
      <P>Materials can arrive directly from the supplier or through a transport partner. For an after-sales enquiry, include your order or invoice number when contacting the team.</P>
      <Link className="reference-link" href="/warranty">Read the warranty policy</Link>
    </LegalPageContent>
  );
}
