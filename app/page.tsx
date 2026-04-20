import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Services } from "@/components/services"
import { WhyPsicotalento } from "@/components/courses"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"
import { CurvedSeparator, WaveSeparator } from "@/components/curved-separator"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      {/* Hero to About - bamboo bg to sage */}
      <WaveSeparator fromColor="#F8F7F3" toColor="#DAD7CD" />
      <About />
      {/* About to Services - sage to bamboo bg */}
      <CurvedSeparator fromColor="#DAD7CD" toColor="#F8F7F3" />
      <Services />
      {/* Services to Courses - bamboo bg to beige */}
      <WaveSeparator fromColor="#F8F7F3" toColor="#F5F5F0" />
      <WhyPsicotalento />
      {/* Courses to Contact - beige to botanical green */}
      <CurvedSeparator fromColor="#F5F5F0" toColor="#6F8F72" />
      <Contact />
      {/* Contact to Footer - botanical green to dark sage */}
      <WaveSeparator fromColor="#6F8F72" toColor="#5A6B5A" />
      <Footer />
    </main>
  )
}
