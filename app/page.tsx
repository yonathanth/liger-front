import type { Metadata } from "next";
import { shareMeta } from "@/lib/seo";
import { getCatalog } from "@/lib/catalog";
import { BUSINESS_AREA, SITE_BASE_URL, SITE_DESCRIPTION, SITE_NAME } from "@/lib/site";
import { HomeContent } from "./home-content";

export const metadata: Metadata = {
  title: `${SITE_NAME} | Gym in ${BUSINESS_AREA}`,
  description: SITE_DESCRIPTION,
  alternates: { canonical: SITE_BASE_URL },
  ...shareMeta({ title: `${SITE_NAME} | Gym in ${BUSINESS_AREA}`, description: SITE_DESCRIPTION, path: "" }),
};

export default async function Home() {
  return <HomeContent initial={await getCatalog()} />;
}
