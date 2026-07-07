import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'

export const metadata = {
  metadataBase: new URL("https://matich-digital.pages.dev"),
  title: {
    default: "MatichDigital | Web Developer Nairobi - Websites, Systems & Apps",
    template: "%s | MatichDigital"
  },
  description: "Matich Digital - A team of three full-stack developers in Nairobi, Kenya. We build websites, POS systems, management systems & mobile apps. No deposit required. Lipa Mdogo Mdogo available.",
  keywords: "web developer nairobi, website design kenya, pos system kenya, mobile app developer nairobi, no deposit website, matichdigital",
  openGraph: {
    title: "MatichDigital | Web Developer Nairobi",
    description: "We build websites, systems & mobile apps. No deposit required. Lipa Mdogo Mdogo available.",
    url: "https://matich-digital.pages.dev",
    siteName: "MatichDigital",
    images: [{ url: "/og-image.webp", width: 1200, height: 630 }],
    locale: "en_KE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MatichDigital | Web Developer Nairobi",
    description: "We build websites, systems & mobile apps. No deposit required.",
    images: ["/og-image.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-white text-navy antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  )
}
