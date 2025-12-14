import './globals.css';
import { Poppins } from "next/font/google";
import type { ReactNode } from "react";

const myFont = Poppins({
  subsets: ["latin"],
  weight: "500",
  variable: "--font-poppins",
});

const myFontLight = Poppins({
  subsets: ["latin"],
  weight: "100",
  variable: "--font-poppins-light",
});


export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={myFont.variable}>
      <body>
        {children}
      </body>
    </html>
  );
}