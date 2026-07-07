import Portfolio from '@/components/Portfolio'

export const metadata = {
  title: "Portfolio",
  description: "View our completed projects — business websites, web systems, mobile apps, and e-commerce platforms built for Kenyan businesses.",
  openGraph: { title: "Portfolio | MatichDigital", description: "See our work — websites, systems, and apps built for Kenyan businesses." },
}

export default function PortfolioPage() {
  return (
    <div className="pt-24">
      <Portfolio />
    </div>
  )
}
