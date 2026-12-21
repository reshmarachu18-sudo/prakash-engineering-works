import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { Roboto } from "next/font/google";
import "./globals.css";

import type { ReactNode } from "react";

const roboto = Roboto({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-roboto",
});

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en" className={roboto.variable}>
      <body className={`${roboto.className} font-sans antialiased`}>
        <Navbar />
        {children}
        
        <Footer/>
      </body>
    </html>
  );
}