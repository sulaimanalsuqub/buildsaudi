import { CarrierRegisterPausedContent } from "@/components/sections/carrier-register-paused-content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  lang: "en",
  path: "/carriers/register",
  title: "Register as a Carrier with Build",
  description: "Contact the Build logistics team about transporting project materials in Saudi Arabia. Carrier onboarding is handled directly by the team.",
  keywords: ["carrier registration Saudi Arabia", "freight partner construction materials", "logistics partner Build"],
});

export default function CarrierRegisterPage() {
  return <CarrierRegisterPausedContent />;
}
