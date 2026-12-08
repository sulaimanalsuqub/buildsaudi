import type { Metadata } from "next";

import { Styleguide } from "@/components/ds/styleguide";

import "../../styles/ds.css";
import "../../styles/styleguide.css";

export const metadata: Metadata = {
  title: "Design system",
  robots: { index: false, follow: false },
};

export default function StyleguidePage() {
  return <Styleguide lang="en" />;
}
