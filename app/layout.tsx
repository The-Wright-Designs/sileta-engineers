import type { Metadata } from "next";

import { Lato } from "next/font/google";
import classNames from "classnames";

import FooterComponent from "@/_components/navigation/footer-component";
import HeaderComponent from "@/_components/navigation/header-component";
import RecaptchaProvider from "@/_components/providers/recaptcha-provider";

const latoSansSerif = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "900"],
});

import "@/_styles/globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.sileta.co.za"),
  title: {
    default: "Sileta Engineers | Mechanical & Electrical Engineering",
    template: "%s | Sileta Engineers",
  },
  description:
    "Sileta Engineers is a South African engineering consultancy providing mechanical and electrical engineering, waste water treatment and critical assets, and multidisciplinary project management.",
  keywords:
    "Sileta Engineers, mechanical engineering, electrical engineering, HVAC, air-conditioning, waste water treatment, critical assets, multidisciplinary project management, engineering consultants South Africa, Gauteng, sileta.co.za",
  openGraph: {
    title: "Sileta Engineers | Mechanical & Electrical Engineering",
    description:
      "Mechanical and electrical engineering, waste water treatment and multidisciplinary project management from experienced South African engineers.",
    type: "website",
    locale: "en_ZA",
    siteName: "Sileta Engineers",
    images: [
      {
        url: "/open-graph-image.webp",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Sileta Engineers",
    url: "https://www.sileta.co.za",
  };
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={classNames(latoSansSerif.className, "antialiased")}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <RecaptchaProvider>
          <HeaderComponent />
          {children}
          <FooterComponent />
        </RecaptchaProvider>
      </body>
    </html>
  );
}
