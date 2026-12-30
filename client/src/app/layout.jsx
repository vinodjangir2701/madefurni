import "./globals.css";
import { SITE_URL } from "@/utils/seo";
import { ToastProvider } from "@/components/ui/Toast";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Made Furni — Precision Woodworking & Furniture Services",
    template: "%s | Made Furni",
  },
  description:
    "Custom builds, furniture restoration, modular kitchens & wardrobes, office furniture and doorstep repair.",
};

// Deliberately minimal — the PromoBar/Header/Footer chrome (and the
// sitewide LocalBusiness JSON-LD) live in app/(site)/layout.tsx instead of
// here, so /admin/* isn't wrapped in public-site navigation or schema that
// only makes sense on public pages. ToastProvider is global since both
// the public site and admin panel use useToast().
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap"
        />
      </head>
      <body>
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
