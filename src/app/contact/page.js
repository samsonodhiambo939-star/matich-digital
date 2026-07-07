import Contact from '@/components/Contact'

export const metadata = {
  title: "Contact",
  description: "Get in touch with Matich Digital in Nairobi, Kenya. WhatsApp, email, or contact form. We respond within 24 hours.",
  openGraph: { title: "Contact | MatichDigital", description: "Contact Matich Digital for web development in Kenya." },
}

export default function ContactPage() {
  return (
    <div className="pt-24">
      <Contact />
    </div>
  )
}
