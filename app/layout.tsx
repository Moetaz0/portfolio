import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Space_Grotesk, JetBrains_Mono, Noto_Sans_Arabic } from "next/font/google";
import { Providers } from "@/components/Providers";
import "./globals.css";
const sans = Space_Grotesk({ subsets: ["latin"], variable: "--font-sans" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });
const ar = Noto_Sans_Arabic({ subsets: ["arabic"], variable: "--font-ar" });
const title = "Moetaz Abdallah — Software Engineer (PFE Jan 2027)";
const description = "Final-year Software Engineering student at Tek Up, seeking a 6-month PFE internship in Full-Stack, Backend/Microservices or Data/AI/NLP.";
export const metadata: Metadata = {
  title, description, metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  openGraph: { title, description, type: "website", siteName: "Moetaz Abdallah — Portfolio", locale: "en_US" },
  twitter: { card: "summary_large_image", title, description },
  icons: { icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='8' fill='%23a78bfa'/><text x='16' y='23' font-size='20' text-anchor='middle' font-family='monospace' fill='%230a0a0c'>M</text></svg>" },
};
const noFlash = `try{var t=localStorage.getItem('theme');if(t)document.documentElement.dataset.theme=t;var l=localStorage.getItem('lang');if(l){document.documentElement.lang=l;document.documentElement.dir=l==='ar'?'rtl':'ltr'}}catch(e){}`;
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" data-theme="obsidian" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: noFlash }} /></head>
      <body className={`${sans.variable} ${mono.variable} ${ar.variable} font-sans antialiased`}><Providers>{children}</Providers><Analytics /></body>
    </html>
  );
}
