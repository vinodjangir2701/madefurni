import { PromoBar } from "@/components/PromoBar";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/Button";

// This file lives at app/not-found.tsx (outside the (site) route group),
// so it renders for any unmatched route including ones under /admin —
// it brings its own PromoBar/Header/Footer since it can't rely on
// (site)/layout.tsx wrapping it.
export default function NotFound() {
  return (
    <>
      <PromoBar badge="Super September" message="Limited-time only: up to 20% off 8M+ deals" />
      <Header />
      <main className="mx-auto flex min-h-[50vh] max-w-content flex-col items-center justify-center px-4 py-24 text-center lg:px-6">
        <p className="font-display text-6xl font-bold text-brand-red">404</p>
        <h1 className="mt-4 font-display text-2xl font-bold text-ink">Page not found</h1>
        <p className="mt-2 max-w-md text-sm text-ink/60">
          The page you&apos;re looking for doesn&apos;t exist or may have moved. Try heading back to
          the homepage, or get in touch if you think this is a mistake.
        </p>
        <div className="mt-6 flex gap-3">
          <Button href="/" variant="primary">
            Back to Home
          </Button>
          <Button href="/contact" variant="outline">
            Contact Us
          </Button>
        </div>
      </main>
      <Footer />
    </>
  );
}
