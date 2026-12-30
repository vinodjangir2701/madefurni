import Link from "next/link";

export function Services({ services }) {
  if (!services.length) return null;

  return (
    <section className="mx-auto max-w-content px-4 py-14 lg:px-6">
      <h2 className="mx-auto max-w-2xl text-center text-section font-semibold">
        What Services Provided By MadeFurni
      </h2>
      <p className="mt-2 text-center text-lg">See the transformation we deliver</p>


      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {
          services.slice(0, 6).map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              /* Photo: public/images/services/<slug>.jpg */
              style={{ backgroundImage: `url(/images/services/${service.slug}.jpg)` }}
              className="group flex aspect-square items-end rounded-lg bg-taupe bg-cover bg-center pb-0"
            >
              <span className="block w-full bg-ink/60 p-5 text-white transition-colors group-hover:bg-brand-red/85 text-center rounded-b-lg">
                <span className="block text-2xl font-semibold leading-tight">{service.title}</span>
                {/* <span className="mt-2 block text-sm">{service.summary}</span> */}
              </span>
            </Link>
          ))
        }
      </div>


    </section>
  );
}
