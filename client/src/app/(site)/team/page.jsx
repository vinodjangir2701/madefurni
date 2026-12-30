import { PageHero } from "@/components/PageHero";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/utils/structuredData";
import { buildMetadata } from "@/utils/seo";
import { getJson } from "@/utils/getJson";

export const metadata = buildMetadata({
  title: "Our Team",
  description: "Meet the people behind Made Furni's craftsmanship and service.",
  path: "/team",
});

const API = process.env.NEXT_PUBLIC_API_URL;

async function getTeam() {
  return getJson("/api/team", []);
}

export default async function TeamPage() {
  const team = await getTeam();

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Our Team", path: "/team" },
        ])}
      />

      <PageHero
        title="Our Team"
        imageAlt="Made Furni technician repairing a window"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Our Team", href: "/team" },
        ]}
      />

      <section className="mx-auto max-w-content px-4 py-16 lg:px-6">
        {team.length === 0 ? (
          <p className="text-sm text-ink/50">Team profiles coming soon.</p>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <div key={member.id} className="text-center">
                {member.media ? (
                  // eslint-disable-next-line @next/next/no-img-element -- arbitrary upload host
                  <img
                    src={`${API}${member.media.url}`}
                    alt={member.name}
                    className="mx-auto h-32 w-32 rounded-full object-cover"
                  />
                ) : (
                  <div className="mx-auto h-32 w-32 rounded-full bg-surface-off" aria-hidden />
                )}
                <h2 className="mt-4 font-display text-lg font-bold text-ink">{member.name}</h2>
                <p className="text-sm text-brand-red">{member.role}</p>
                {member.bio && <p className="mt-2 text-sm text-ink/60">{member.bio}</p>}
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
