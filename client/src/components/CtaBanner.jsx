import { Button } from "./ui/Button";

export function CtaBanner({ title, description }) {
  return (
    <section className="bg-surface px-4 py-16 text-center lg:px-6">
      <div className="mx-auto max-w-narrow">
        <h2 className="font-display text-2xl font-bold text-ink lg:text-3xl">{title}</h2>
        <p className="mt-4 text-sm text-ink/70">{description}</p>
        <div className="mt-6 flex justify-center gap-3">
          <Button href="/book-carpenter" variant="accent">
            Book Carpenter →
          </Button>
          <Button href="/contact" variant="outline">
            Chat or Call Us
          </Button>
        </div>
      </div>
    </section>
  );
}
