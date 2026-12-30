import { PageHero } from "@/components/PageHero";
import { EstimateForm } from "@/components/EstimateForm";
import { getEstimatorConfigurations } from "@/api/getEstimatorConfigurations";

import { buildMetadata } from "@/utils/seo";

export const metadata = buildMetadata({
  title: "Get an Estimate",
  description:
    "Get an instant approximate price range for your kitchen, bedroom, or wardrobe project.",
  path: "/estimate",
});

export default async function EstimatePage() {
  const configurations = await getEstimatorConfigurations();

  return (
    <>
      <PageHero title="Get an Estimate" imageAlt="Made Furni technician repairing a window" />
      <section className="mx-auto max-w-content px-4 py-16 lg:px-6">
        <EstimateForm configurations={configurations ?? undefined} />
      </section>
    </>
  );
}
