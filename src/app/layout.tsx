import { JetBrains_Mono, Monoton } from "next/font/google";
import CanvasCursor from "@/components/Corsor";
import "./globals.css";
import Header from "@/components/Header";
import PageTransition from "@/components/PageTransition";
import StairTransition from "@/components/StairTransition";
import Footer from "@/components/Footer";
import { PersonJsonLd, ProfilePageJsonLd, WebSiteJsonLd } from "@/components/JsonLd";
import { defaultMetadata } from "@/lib/seo";
import { ReactNode } from "react";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const monoton = Monoton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-monoton",
  display: "swap",
});

export const metadata = defaultMetadata;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${jetbrainsMono.variable} ${monoton.variable}`}>
      <head>
        <PersonJsonLd />
        <WebSiteJsonLd />
        <ProfilePageJsonLd />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const theme = localStorage.getItem('theme');
                if (theme === 'dark') {
                  document.documentElement.classList.add('dark');
                }
              } catch (_) {}
            `,
          }}
        />
      </head>
      <body
        className={`jetbrains-mono antialiased bg-background text-textColor `}
        suppressHydrationWarning
      >
        {/* fab icon */}

        <Header></Header>
        {/* <div className=" pt-20"></div> */}
        <StairTransition />
        <PageTransition>{children}</PageTransition>
        {/* cursor effect */}
        <CanvasCursor />
        <Footer />
      </body>
    </html>
  );
}
