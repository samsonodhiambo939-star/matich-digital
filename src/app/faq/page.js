import FAQ from '@/components/FAQ'

export const metadata = {
  title: "FAQ",
  description: "Frequently asked questions about web development in Kenya — pricing, timeline, deposits, hosting, and more.",
  openGraph: { title: "FAQ | MatichDigital", description: "Answers to common questions about web development in Kenya." },
}

export default function FAQPage() {
  return (
    <div className="pt-24">
      <FAQ />
    </div>
  )
}
