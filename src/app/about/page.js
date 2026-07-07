import About from '@/components/About'
import Team from '@/components/Team'
import Process from '@/components/Process'
import WhyChooseUs from '@/components/WhyChooseUs'

export const metadata = {
  title: "About",
  description: "Meet the Matich Digital team — full-stack developers in Nairobi, Kenya. We build websites, systems, and mobile apps. No deposit, Lipa Mdogo Mdogo.",
  openGraph: { title: "About | MatichDigital", description: "Meet our team of full-stack developers in Nairobi, Kenya." },
}

export default function AboutPage() {
  return (
    <div className="pt-24">
      <About />
      <Team />
      <Process />
    </div>
  )
}
