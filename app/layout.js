import { Noto_Sans_TC } from "next/font/google";

import "./globals.css";
import "./scrollBar.css";
import "./variables.css";

const notoSansTC = Noto_Sans_TC({
  subsets: ["latin"],
  display: "swap",
});

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata = {
  metadataBase: new URL("https://hex2023.worksbyaaron.com"),
  title: "2023 體驗營切版任務二",
  description: "2023 體驗營切版任務二 by Aaron",
  openGraph: {
    type: "website",
    url: "./",
    images: [
      {
        url: "/image/og-image.webp",
        width: 1792,
        height: 1024,
        alt: "2023 體驗營切版任務二",
      },
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-Hant" className={notoSansTC.className}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
