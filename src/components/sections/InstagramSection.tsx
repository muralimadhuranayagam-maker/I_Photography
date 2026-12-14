"use client";

import React from "react";
import Image from "next/image";
import { InstagramIcon } from "@/components/ui/BrandIcons";
import { useTranslations } from "next-intl";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GlassButton } from "@/components/ui/GlassButton";
import { Reveal } from "@/components/motion/Reveal";
import type { InstagramPostItem } from "@/lib/types";
import { isPlaceholderLink } from "@/lib/whatsapp";

interface InstagramSectionProps {
  posts: InstagramPostItem[];
  handle: string;
  instagramUrl: string;
}

export function InstagramSection({
  posts,
  handle,
  instagramUrl,
}: InstagramSectionProps) {
  const t = useTranslations("instagram");
  const displayHandle =
    handle && !handle.startsWith("[") ? `@${handle.replace(/^@/, "")}` : "@[INSTAGRAM_HANDLE]";
  const targetUrl = isPlaceholderLink(instagramUrl)
    ? "https://instagram.com"
    : instagramUrl;

  return (
    <section className="section-pad bg-[var(--bg)]">
      <div className="container-apple space-y-10">
        <Reveal>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeader
              eyebrow={t("eyebrow")}
              titlePrimary={t("titlePrimary")}
              titleMuted={displayHandle}
            />
            <GlassButton
              variant="glass-dark"
              size="md"
              asChild
              className="w-fit shrink-0"
            >
              <a href={targetUrl} target="_blank" rel="noopener noreferrer">
                {t("cta")}
              </a>
            </GlassButton>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5 sm:gap-5">
          {posts.slice(0, 6).map((post, idx) => (
            <Reveal key={post.id} delay={0.05 * idx}>
              <a
                href={isPlaceholderLink(post.postUrl) ? targetUrl : post.postUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block aspect-square overflow-hidden rounded-[18px] bg-black/5 shadow-sm focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[var(--link)]/40"
              >
                <Image
                  src={post.image.url}
                  alt={post.image.alt || post.caption}
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 flex flex-col justify-between bg-black/50 p-4 sm:p-5 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <div className="flex justify-end">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/20 backdrop-blur-md">
                      <InstagramIcon className="h-4 w-4" />
                    </span>
                  </div>
                  <p className="text-[13px] sm:text-[14px] font-medium leading-snug line-clamp-2">
                    {post.caption}
                  </p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
