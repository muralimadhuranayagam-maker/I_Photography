import Image from "next/image";
import { getSiteData } from "@/lib/cms";

/** Full logo above the sign-in form, over the same photo as the website's booking section. */
export async function LoginBrand() {
  const { settings } = await getSiteData("en");
  return (
    <div className="ip-login-brand">
      <div aria-hidden className="ip-login-backdrop">
        <Image src={settings.sectionImages.bookingBackdrop} alt="" fill sizes="100vw" />
      </div>
      <Image
        src="/brand/iphotographz-ir.png"
        alt="IPHOTOGRAPHZ, Ordinary Staysout"
        width={1058}
        height={167}
        priority
      />
      <p>Studio panel</p>
    </div>
  );
}

/** The boxed "IR" on its own, used in the top bar. */
export function BrandIcon() {
  return <span className="ip-monogram" role="img" aria-label="Dashboard" />;
}
