import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const description =
  "Make a countdown widget for website pages. Set the date, time, and time zone, then copy the countdown timer HTML script or iframe. No account needed to embed."

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Countdown Widget",
  url: "https://countdownwidget.org/",
  description,
}

export const metadata: Metadata = {
  metadataBase: new URL("https://countdownwidget.org"),
  title: {
    default: "Countdown Widget for Your Website",
    template: "%s · Countdown Widget",
  },
  description,
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    siteName: "Countdown Widget",
    locale: "en_US",
  },
  twitter: { card: "summary" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full w-full min-w-0 flex-col">
        <script
          dangerouslySetInnerHTML={{
            __html:
              '(function(){try{if(localStorage.getItem("cw-theme")==="dark")document.documentElement.classList.add("dark")}catch(e){}})()',
          }}
        />
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Script id="microsoft-clarity" strategy="afterInteractive">{`
          (function(c,l,a,r,i,t,y){
            c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
            t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window, document, "clarity", "script", "zugl3ngpwm");
        `}</Script>
      </body>
    </html>
  );
}
