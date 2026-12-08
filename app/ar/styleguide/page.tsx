import type { Metadata } from "next";

import { Styleguide } from "@/components/ds/styleguide";

import "../../styles/ds.css";
import "../../styles/styleguide.css";

export const metadata: Metadata = {
  title: "نظام التصميم",
  robots: { index: false, follow: false },
};

export default function ArabicStyleguidePage() {
  return <Styleguide lang="ar" />;
}
