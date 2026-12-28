import Image from "next/image";
import { BrandMark } from "@/components/ui/BrandMark";
import { FramedPortrait } from "@/components/ui/FramedPortrait";

/**
 * One person in About: portrait, name and role, then their story. Everyone uses this same card,
 * so all the portraits are the same size at every screen width.
 */
export function PersonCard({
  photo,
  photoAlt,
  name,
  role,
  logo,
  logoAlt = "",
  children,
}: {
  photo: string;
  photoAlt: string;
  name: string;
  role: string;
  /** Picture for the small square on the portrait; the "I" mark when left out. */
  logo?: string;
  logoAlt?: string;
  /** The story, as paragraphs. */
  children: React.ReactNode;
}) {
  return (
    <article className="group grid grid-cols-[124px_1fr] items-start gap-x-7 gap-y-7 sm:flex sm:flex-row sm:items-start sm:gap-[58px]">
      <FramedPortrait
        src={photo}
        alt={photoAlt}
        sizes="(min-width: 640px) 260px, 130px"
        frameClassName="frame-offset-responsive"
        className="mr-[10px] shrink-0 sm:mr-0 sm:w-[250px] min-[73.75rem]:w-[208px]"
        cardClassName="-bottom-4 -right-4 w-[44%] border-[3px] sm:-bottom-8 sm:-right-8 sm:border-[5px]"
        card={
          logo ? (
            <Image
              src={logo}
              alt={logoAlt}
              fill
              sizes="(min-width: 640px) 120px, 60px"
              className="object-cover grayscale transition-[filter] duration-500 group-hover:grayscale-0"
            />
          ) : (
            <div aria-hidden className="flex h-full items-center justify-center bg-[#0b0b0b] text-white">
              <BrandMark className="w-[58%]" />
            </div>
          )
        }
      />
      {/* Phones: name sits beside the small photo, the story runs full width below */}
      <div className="contents sm:block sm:min-w-0 sm:max-w-md">
        <div className="self-center border-b border-[#e2e2e2] pb-5 sm:self-auto">
          <p className="person-name">{name}</p>
          <p className="person-role">{role}</p>
        </div>
        <div className="person-story col-span-2 sm:col-span-1 sm:mt-5">{children}</div>
      </div>
    </article>
  );
}
