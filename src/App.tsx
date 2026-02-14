import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { CTACards } from './components/CTACards'
import { About } from './components/About'
import { Topics } from './components/Topics'
import { Speakers } from './components/Speakers'
import { Testimonials } from './components/Testimonials'
import { Gallery } from './components/Gallery'
import { SponsorsCTA } from './components/SponsorsCTA'
import { FAQ } from './components/FAQ'
import { Footer } from './components/Footer'

function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <CTACards />
        <About />
        <Topics />
        <Speakers />
        <Testimonials />
        <Gallery />
        <SponsorsCTA />
        <FAQ />
        <Footer />
      </main>
    </>
  )
}

export default App
