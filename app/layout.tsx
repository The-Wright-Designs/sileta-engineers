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
  title: "Sileta Engineers",
  description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  keywords:
    "Sileta Engineers, Sileta Engineers South Africa, engineers South Africa, engineering services, engineering consultants, engineering company South Africa, engineering solutions, professional engineers, engineering projects, engineering design, engineering consultancy, sileta.co.za",
  openGraph: {
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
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
