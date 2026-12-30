// Home page

import { existsSync } from 'node:fs'
import Footer from '@/components/layout/Footer'
import Navbar from '@/components/layout/Navbar'
import SmoothScroll from '@/components/layout/SmoothScroll'
import ChatPop from '@/components/ui/ChatPop'
import Extras from '@/components/layout/Extras'
import Contact from '@/components/sections/Contact'
import Profile from '@/components/sections/Profile'
import Repos from '@/components/sections/Repos'
import Work from '@/components/sections/Work'
import About from '@/components/sections/About/About'
import Hero from '@/components/sections/Hero/Hero'
import { TravellingLogo } from '@/components/three/LazyLogoScenes'

export default function Home() {
  // The resume button appears once public/resume.pdf exists
  const hasResume = existsSync('public/resume.pdf')

  return (
    <>
      <SmoothScroll />
      <Navbar />

      <main>
        <Hero />
        <About />
        <Profile />
        <Work />
        <Repos />
        <Contact hasResume={hasResume} />
      </main>

      <Footer />

      <TravellingLogo />
      <Extras />
      <ChatPop />
    </>
  )
}
