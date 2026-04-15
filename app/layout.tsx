import type { Metadata } from "next";
import { Work_Sans } from "next/font/google";
import { Providers } from "./providers";

import "@/styles/main.scss";

const workSans = Work_Sans({
  variable: "--font-work-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Lendsqr Assessment",
  description: "Lendsqr Assessment",
};

export default function RootLayout({
  children,
}: Readonly<{ 
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${workSans.variable}`} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
