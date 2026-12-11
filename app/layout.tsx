import BrochureLeadModal from "@/components/BrochureLeadModal";
import ConsultationModal from "@/components/ConsultationModal";
import JsonLd from "@/components/JsonLd";
import FloatingContact from "@/components/layout/FloatingContact";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import SmoothScroll from "@/components/layout/SmoothScroll";
import { BrochureProvider } from "@/data/BrochureContext";
import { ConsultationProvider } from "@/data/ConsultationContext";
import { allProductLinks } from "@/data/products";
import { staticPageSeo } from "@/data/seo/pages";
import { buildPageMetadata } from "@/lib/seo";
import { getSiteUrl } from "@/lib/seo/site";
import { organizationSchema } from "@/lib/seo/structured-data";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import type { Metadata } from "next";
import { Architects_Daughter, Stack_Sans_Headline } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const GA_MEASUREMENT_ID = "G-6GDQT9SGY9";

// Next has no fallback metrics for this family, so it warns and skips the
// generated fallback. Opt out and name the fallbacks ourselves instead.
const stackSansHeadline = Stack_Sans_Headline({
  variable: "--font-stack-sans-headline",
  subsets: ["latin"],
  adjustFontFallback: false,
  fallback: ["system-ui", "arial"],
});

const architectsDaughter = Architects_Daughter({
  weight: "400",
  variable: "--font-architects-daughter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  ...buildPageMetadata(staticPageSeo.home),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${stackSansHeadline.variable} ${architectsDaughter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <JsonLd data={organizationSchema()} />
        <AppRouterCacheProvider options={{ enableCssLayer: true }}>
          <SmoothScroll>
            <ConsultationProvider>
              <BrochureProvider>
                <Navbar />
                <div style={{ paddingTop: "59px" }}>{children}</div>
                <Footer productGroups={allProductLinks()} />
                <ConsultationModal />
                <BrochureLeadModal />
                <FloatingContact />
              </BrochureProvider>
            </ConsultationProvider>
          </SmoothScroll>
        </AppRouterCacheProvider>

        {/* Google Analytics (gtag.js). afterInteractive keeps it out of the
            critical path, so it never delays first paint. GA4 picks up
            client-side route changes on its own via history events, so page
            views need no extra wiring. */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}');
          `}
        </Script>
      </body>
    </html>
  );
}
