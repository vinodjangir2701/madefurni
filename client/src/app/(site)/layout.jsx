import { PromoBar } from "@/components/PromoBar";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ScrollTopButton } from "@/components/ScrollTopButton";
import { JsonLd } from "@/components/JsonLd";
import { localBusinessSchema } from "@/utils/structuredData";
import { getJson } from "@/utils/getJson";

// Fetched at request time so an admin edit to the promo bar shows up on
// the next page load without a redeploy. Falls back to the design's
// original copy if the API is unreachable or the setting isn't set yet.
async function getPromoBarSetting() {
  const fallback = {
    badge: "Super September",
    message: "Limited-time only: up to 20% off 8M+ deals",
  };
  const settings = await getJson("/api/settings", {});
  return settings.promoBar ?? fallback;
}

export default async function SiteLayout({ children }) {
  const promoBar = await getPromoBarSetting();

  return (
    <>
      <JsonLd data={localBusinessSchema()} />
      <PromoBar badge={promoBar.badge} message={promoBar.message} />
      <Header />
      <main>{children}</main>
      <Footer />
      <ScrollTopButton />
    </>
  );
}
