import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  "Make a countdown timer for your website. Set the date, preview it, and copy a script or iframe. No account required."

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
      <body className="flex min-h-full flex-col">
        <script
          dangerouslySetInnerHTML={{
            __html:
              '(function(){try{if(localStorage.getItem("cw-theme")==="dark")document.documentElement.classList.add("dark")}catch(e){}})()',
          }}
        />
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
