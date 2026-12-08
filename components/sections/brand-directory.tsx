import Image from "next/image";
import { getMarketing } from "@/lib/dictionaries/marketing";

const brands = [
  { name: "GROHE", file: "grohe" },
  { name: "NEPROPLAST", file: "neproplast" },
  { name: "DueGi Rubinetterie", file: "duegi" },
  { name: "American Standard", file: "american-standard" },
  { name: "Grundfos", file: "grundfos" },
  { name: "Hansgrohe", file: "hansgrohe" },
  { name: "Roca", file: "roca" },
  { name: "RAKtherm", file: "raktherm" },
];

export function BrandDirectory({ isRtl = false }: { isRtl?: boolean }) {
  const t = getMarketing(isRtl);
  return (
    <section className="brand-directory marketing-container" aria-labelledby="brands-title">
      <header><h2 id="brands-title">{t.brandsTitle}</h2><p>{t.brandsBody}</p></header>
      <ul>{brands.map(brand => (
        <li key={brand.file}><Image src={`/images/brands/${brand.file}.webp`} alt={brand.name} width={140} height={54} sizes="100px" /></li>
      ))}</ul>
    </section>
  );
}
