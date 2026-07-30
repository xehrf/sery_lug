import type { Metadata, Viewport } from "next";
import { PT_Serif, PT_Sans } from "next/font/google";
import "./globals.css";

const ptSerif = PT_Serif({
  variable: "--font-pt-serif",
  subsets: ["cyrillic", "latin"],
  weight: ["400", "700"],
});

const ptSans = PT_Sans({
  variable: "--font-pt-sans",
  subsets: ["cyrillic", "latin"],
  weight: ["400", "700"],
});

const description =
  "Серый Луг — тихое место для отдыха вдали от города: луг, лес и гостеприимные люди. Приезжайте отдохнуть от суеты.";

export const metadata: Metadata = {
  title: "Серый Луг — база отдыха на природе",
  description,
  openGraph: {
    title: "Серый Луг — база отдыха на природе",
    description,
    type: "website",
    locale: "ru_RU",
  },
};

export const viewport: Viewport = {
  themeColor: "#faf6ec",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${ptSerif.variable} ${ptSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-ink">
        {children}
      </body>
    </html>
  );
}
