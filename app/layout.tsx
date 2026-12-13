import type { Metadata } from "next";
import "./globals.css";
import { Footer, Header, Intro } from "@/components/chrome";
import { SmoothScroll } from "@/components/motion";

export const metadata: Metadata = {
  title: {
    default: "Westford | Insurance Brokers & Risk Managers",
    template: "%s | Westford Insurance Brokers",
  },
  description:
    "Westford is an IRDAI-licensed direct insurance broker (Life & General) in Ahmedabad. Claim consultancy, risk management, gap analysis, and motor, health, property, liability and project insurance.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Roboto:wdth,wght@75..100,300..700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <SmoothScroll />
        <Intro />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
