import { useTranslations } from "next-intl";
import { Reveal } from "@/components/motion/Reveal";
import { PersonCard } from "@/components/ui/PersonCard";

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

/** "With gratitude": comes right after the owner in About. */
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
            <PersonCard
              photo={photo}
              photoAlt={t(`${key}.photoAlt`)}
              name={t(`${key}.name`)}
              role={t(`${key}.studio`)}
              logo={logo}
              logoAlt={t(`${key}.studio`)}
            >
              <p>{t.rich(`${key}.text1`, { b: bold })}</p>
              <p>{t.rich(`${key}.text2`, { b: bold })}</p>
            </PersonCard>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
