import { useTranslations } from "next-intl";
import { BrandMark } from "@/components/ui/BrandMark";
import { FramedPortrait } from "@/components/ui/FramedPortrait";

const bold = (chunks: React.ReactNode) => <strong>{chunks}</strong>;

/** A smaller card for a team member, shown beside the owner's story. */
export function AboutTeam() {
  const t = useTranslations("about.team");

  return (
    <div className="mt-14">
      <p className="mono-label">{t("label")}</p>
      <article className="mt-8 grid grid-cols-[112px_1fr] items-start gap-x-9 gap-y-8 sm:grid-cols-[150px_1fr] sm:gap-x-12">
        <FramedPortrait
          src="/about/sachin-portrait.jpg"
          alt={t("sachin.photoAlt")}
          sizes="170px"
          frameClassName="frame-offset-sm"
          className="mr-[10px] sm:row-span-2"
          cardClassName="-bottom-4 -right-4 w-[42%] border-[3px]"
          card={
            <div aria-hidden className="flex h-full items-center justify-center bg-[#0b0b0b] text-white">
              <BrandMark className="w-[58%]" />
            </div>
          }
        />
        <div className="self-center sm:self-start sm:pt-1">
          <p className="person-name">{t("sachin.name")}</p>
          <p className="person-role">{t("sachin.role")}</p>
        </div>
        <div className="person-story col-span-2 sm:col-span-1 sm:col-start-2">
          <p>{t("sachin.text1")}</p>
          <p>{t.rich("sachin.text2", { b: bold })}</p>
          <p className="person-quote">{t("sachin.text3")}</p>
        </div>
      </article>
    </div>
  );
}
