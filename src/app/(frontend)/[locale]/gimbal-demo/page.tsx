import React from "react";
import { setRequestLocale } from "next-intl/server";
import { GimbalDemoClient } from "@/components/demos/GimbalDemoClient";

export default async function GimbalDemoPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <GimbalDemoClient />;
}
