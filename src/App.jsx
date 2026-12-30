import { useState } from 'react'
import Navbar from './components/Navbar/Navbar.jsx'
import Hero from './components/Hero/Hero.jsx'
import Skills from './components/Skills/Skills.jsx'
import HowItWorks from './components/HowItWorks/HowItWorks.jsx'
import JoinForm from './components/JoinForm/JoinForm.jsx'
import Footer from './components/Footer/Footer.jsx'
import FAQ from './components/FAQ/FAQ.jsx'
import Stats from './components/Stats/Stats.jsx'
import SkillMatch from './components/SkillMatch/SkillMatch.jsx'

export default function App() {
  const [wanted, setWanted] = useState('')

  const pickSkill = (name) => {
    setWanted(name)
    document.getElementById('join').scrollIntoView()
  }

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <HowItWorks />
        <SkillMatch onPick={pickSkill} />
        <Skills onPick={pickSkill} />
        <FAQ />
        <JoinForm wanted={wanted} setWanted={setWanted} />
      </main>
      <Footer />
    </>
  )
}
