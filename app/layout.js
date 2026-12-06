import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Sprite from "@/components/Sprite";
import ScrollFx from "@/components/ScrollFx";
import Icon from "@/components/Icon";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata = {
  title: "Aashna by Rahul | Animal rescue and veterinary care in Delhi NCR",
  description:
    "Aashna by Rahul is an animal welfare initiative led by veterinarian Dr. Rahul Malik. Rescue, treatment, vaccination, sterilisation, shelter and adoption for street animals across Delhi NCR.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${jakarta.variable} ${fraunces.variable}`}>
      <body>
        <Sprite />
        <ScrollFx />
        <a className="skip" href="#main">
          Skip to content
        </a>
        <div className="topbar">
          <div className="wrap">
            <span>Found an injured or sick animal in Delhi NCR?</span>
            <a
              href="https://wa.me/919053224341?text=Hi%2C%20I%20found%20an%20animal%20that%20needs%20help."
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp +91 90532 24341
            </a>
          </div>
        </div>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <div className="mobile-bar">
          <a
            className="btn btn-outline"
            href="https://wa.me/919053224341?text=Hi%2C%20I%20found%20an%20animal%20that%20needs%20help."
            target="_blank"
            rel="noopener noreferrer"
          >
            Report
          </a>
          <a className="btn btn-accent" href="/donate">
            <Icon name="heart" />
            Donate
          </a>
        </div>
        <div className="toast" id="toast" role="status" aria-live="polite" />
      </body>
    </html>
  );
}
