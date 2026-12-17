import type { Metadata } from "next";
import localFont from "next/font/local";
import { Libre_Baskerville } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Topper from "./components/topper";
import Footer from "./components/footer";

const advercase = localFont({
  src: [
    {
      path: "./fonts/Advercase-Font-Demo-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/Advercase-Font-Demo-Italic.woff2",
      weight: "400",
      style: "italic",
    },
    {
      path: "./fonts/Advercase-Font-Demo-Bold.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "./fonts/Advercase-Font-Demo-BoldItalic.woff2",
      weight: "700",
      style: "italic",
    },
  ],
  variable: "--font-advercase",
  display: "swap",
});

const helloOrganic = localFont({
  src: "./fonts/Hello-OrganicHand.woff2",
  weight: "400",
  style: "normal",
  variable: "--font-hello-organic",
  display: "swap",
});

const libreBaskerville = Libre_Baskerville({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-baskerville",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Freelance Jordan",
  description:
    "Web design, development, branding, media and SEO by Jordan Moureau.",
  other: {
    "business-profile-verification":
      "iqxEzK2mDCDqNQZFOXVEF7VJfKwoLYLizNzgX5RW0TQ",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${advercase.variable} ${helloOrganic.variable} ${libreBaskerville.variable}`}
    >
      <body>
        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-SVBH3QFQSY"
          strategy="afterInteractive"
        />

        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-SVBH3QFQSY');
          `}
        </Script>

        <Topper />
        {children}
        <Footer />
      </body>
    </html>
  );
}
