import type { Metadata } from "next";
import { PROFILE } from "@/data/profile";

export const metadata: Metadata = {
  title: PROFILE.brandTitle,
  description: PROFILE.metaDescription,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://api.fontshare.com/v2/css?f[]=clash-grotesk@700,600,500,800,900&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Alex+Brush&family=Great+Vibes&family=Monsieur+La+Doulaise&family=Pinyon+Script&family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,700&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <link rel="stylesheet" href="/css/base.css" />
        <link rel="stylesheet" href="/css/style.css" />
        <link rel="stylesheet" href="/css/glass-folder.css" />
        <link rel="stylesheet" href="/css/ghost-cursor.css" />
      </head>
      <body className="antialiased selection:bg-[#DCEBFF]/20 selection:text-[#DCEBFF]">
        {children}
      </body>
    </html>
  );
}
