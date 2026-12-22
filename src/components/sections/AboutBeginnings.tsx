import Image from "next/image";
import { useTranslations } from "next-intl";
import { Reveal } from "@/components/motion/Reveal";
import { FramedPortrait } from "@/components/ui/FramedPortrait";

/**
 * The two photographers the studio thanks for its start; text lives in messages → about.beginnings.
 */
const PEOPLE = [
  {
    key: "sownthar",
    photo: "/about/sownthar-portrait.jpg",
    logo: "/about/cruz-card.webp",
  },
  {
    key: "muthuraj",
    photo: "/about/muthuraj-portrait.jpg",
    logo: "/about/studio-green-card.webp",
  },
] as const;

/** <b>…</b> in the texts: the people and studio names. */
const bold = (chunks: React.ReactNode) => <strong>{chunks}</strong>;

/** "With gratitude": opens the studio part of About, right before the owner. */
export function AboutBeginnings() {
  const t = useTranslations("about.beginnings");

  return (
    <div className="container-apple">
      <Reveal>
        <div className="max-w-3xl space-y-6">
          <p className="mono-label">{t("label")}</p>
          <h2 className="mono-title">
            {t("title")} <span className="mono-title-soft">{t("titleSoft")}</span>
          </h2>
        </div>
      </Reveal>
      <div className="mt-12 grid grid-cols-1 gap-16 md:mt-16 min-[73.75rem]:grid-cols-2 min-[73.75rem]:gap-12">
        {PEOPLE.map(({ key, photo, logo }, i) => (
          <Reveal key={key} delay={i * 0.08}>
            <article className="group grid grid-cols-[124px_1fr] items-start gap-x-7 gap-y-7 sm:flex sm:flex-row sm:items-start sm:gap-[58px]">
              <FramedPortrait
                src={photo}
                alt={t(`${key}.photoAlt`)}
                sizes="(min-width: 640px) 260px, 130px"
                frameClassName="frame-offset-responsive"
                className="mr-[10px] shrink-0 sm:mr-0 sm:w-[250px] min-[73.75rem]:w-[208px]"
                cardClassName="-bottom-4 -right-4 w-[44%] border-[3px] sm:-bottom-8 sm:-right-8 sm:border-[5px]"
                card={
                  <Image
                    src={logo}
                    alt={t(`${key}.studio`)}
                    fill
                    sizes="(min-width: 640px) 120px, 60px"
                    className="object-cover grayscale transition-[filter] duration-500 group-hover:grayscale-0"
                  />
                }
              />
              {/* Phones: name sits beside the small photo, the story runs full width below */}
              <div className="contents sm:block sm:min-w-0 sm:max-w-md">
                <div className="self-center border-b border-[#e2e2e2] pb-5 sm:self-auto">
                  <p className="person-name">{t(`${key}.name`)}</p>
                  <p className="person-role">{t(`${key}.studio`)}</p>
                </div>
                <div className="person-story col-span-2 sm:col-span-1 sm:mt-5">
                  <p>{t.rich(`${key}.text1`, { b: bold })}</p>
                  <p>{t.rich(`${key}.text2`, { b: bold })}</p>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
