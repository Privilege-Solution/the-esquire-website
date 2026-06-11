import type { Metadata } from "next";
import { Jost, IBM_Plex_Sans_Thai, Noto_Serif_Thai } from "next/font/google";
import localFont from "next/font/local";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BookingProvider } from "@/components/booking/BookingContext";
import { BookingModal } from "@/components/booking/BookingModal";
import "@/styles/globals.css";

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-jost",
  display: "swap",
});

const ibmPlexSansThai = IBM_Plex_Sans_Thai({
  subsets: ["thai"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-ibm-plex-thai",
  display: "swap",
});

const notoSerifThai = Noto_Serif_Thai({
  subsets: ["thai"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-serif-thai",
  display: "swap",
});

const baskervville = localFont({
  src: [
    {
      path: "../../public/fonts/Baskervville-VariableFont_wght.ttf",
      weight: "400 700",
      style: "normal",
    },
    {
      path: "../../public/fonts/Baskervville-Italic-VariableFont_wght.ttf",
      weight: "400 700",
      style: "italic",
    },
  ],
  variable: "--font-baskervville",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "The Esquire - The Ease of Living", template: "%s | The Esquire" },
  description: "The Esquire offers professional property management and a one stop service solution. With our expertise and highly qualified team, we are confident in our ability to enhance your quality of life to the highest standards.",
  openGraph: {
    siteName: "The Esquire - The Ease of Living",
    locale: "en_US",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${jost.variable} ${baskervville.variable} ${ibmPlexSansThai.variable} ${notoSerifThai.variable}`}
    >
      <head>
        <link rel="icon" href="/favicon.png" />
      </head>
      <body>
        <BookingProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <BookingModal />
        </BookingProvider>
      </body>
    </html>
  );
}
