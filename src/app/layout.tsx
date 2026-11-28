import type { Metadata, Viewport } from "next";
import { Inter, Poppins } from "next/font/google";
import Providers from "@/app/providers";
import { SITE } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-heading",
  display: "swap",
});

const description =
  "A client-side mini storefront built with Next.js, TypeScript, Formik + Yup and Framer Motion: product CRUD, search, filters, a persistent cart and accessible animated modals.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.liveUrl),
  title: `${SITE.name} · Product Catalog`,
  description,
  authors: [{ name: "Abdullah Alam", url: SITE.authorUrl }],
  openGraph: {
    title: `${SITE.name} · Product Catalog`,
    description,
    url: SITE.liveUrl,
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#4f46e5",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body>
        <a className="skip-link" href="#catalog">
          Skip to catalog
        </a>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
