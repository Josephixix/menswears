import type { Metadata } from "next";
import { EB_Garamond} from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LenisProvider from "../components/LenisProvider";

const EBGaramond = EB_Garamond({
  variable: "--font-EB_Garamond",
  subsets: ["latin"],
});


export const metadata: Metadata = {
  title: "menswear",
  description: "site by menswear",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${EBGaramond.variable} antialiased`}
      >
        <Navbar />
              <LenisProvider>{children}</LenisProvider>
        <Footer />
      </body>
    </html>
  );
}
