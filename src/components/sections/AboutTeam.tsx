import { useTranslations } from "next-intl";
import { PersonCard } from "@/components/ui/PersonCard";

const bold = (chunks: React.ReactNode) => <strong>{chunks}</strong>;

/** Sachin, in the same card as everyone else in About. */
export function AboutTeam() {
  const t = useTranslations("about.team.sachin");

  return (
    <PersonCard
      photo="/about/sachin-portrait.jpg"
      photoAlt={t("photoAlt")}
      name={t("name")}
      role={t("role")}
    >
      <p>{t("text1")}</p>
      <p>{t.rich("text2", { b: bold })}</p>
      <p className="person-quote">{t("text3")}</p>
    </PersonCard>
  );
}
