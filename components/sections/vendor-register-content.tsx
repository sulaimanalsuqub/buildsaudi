import { VendorRegistrationForm } from "@/components/forms/vendor-registration-form";
import { Container } from "@/components/ui/container";

type VendorRegisterContentProps = {
  isRtl?: boolean;
};

export function VendorRegisterContent({ isRtl = false }: VendorRegisterContentProps) {
  return (
    <main id="main-content" dir={isRtl ? "rtl" : "ltr"} className={isRtl ? "build-registration-page min-h-[calc(100svh-72px)] py-8 md:py-12" : "build-registration-page min-h-screen bg-white py-14 md:py-20"}>
      <Container>
        <div id="supplier-registration-form" className="mx-auto w-full max-w-xl scroll-mt-28">
          <VendorRegistrationForm isRtl={isRtl} />
        </div>
      </Container>
    </main>
  );
}
