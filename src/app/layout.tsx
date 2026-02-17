import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });

export const metadata: Metadata = {
  title: "Free Invoice Generator - Create Professional Invoices Online | InvoiceForge",
  description: "Create beautiful, professional invoices in seconds. Free online invoice generator with PDF download, multiple templates, and real-time preview. No signup required.",
  keywords: ["invoice generator", "free invoice maker", "online invoice tool", "PDF invoice", "invoice template"],
  openGraph: {
    title: "InvoiceForge — Free Professional Invoice Generator",
    description: "Create stunning invoices in seconds. Multiple templates, PDF download, no signup.",
    type: "website",
    url: "https://invoiceforge.vercel.app",
    siteName: "InvoiceForge",
  },
  twitter: {
    card: "summary_large_image",
    title: "InvoiceForge — Free Professional Invoice Generator",
    description: "Create stunning invoices in seconds. Multiple templates, PDF download, no signup.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              name: "InvoiceForge",
              applicationCategory: "BusinessApplication",
              operatingSystem: "Web",
              offers: {
                "@type": "Offer",
                price: "0",
                priceCurrency: "USD",
              },
              description: "Free online invoice generator with professional templates and PDF export.",
            }),
          }}
        />
      </head>
      <body className={`${geist.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
