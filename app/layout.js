import { Bodoni_Moda, Manrope } from "next/font/google";
import "./globals.css";

const serif = Bodoni_Moda({ subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"], variable: "--font-serif" });
const sans = Manrope({ subsets: ["latin"], variable: "--font-sans" });

export const metadata = {
  title: "Ehtasham Hameed — Web Designer & Developer",
  description:
    "Portfolio of Ehtasham Hameed — premium websites, funnels and stores on GoHighLevel, WordPress, Shopify, WooCommerce, Wix, Squarespace and eBay.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <head>
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body>{children}</body>
    </html>
  );
}
