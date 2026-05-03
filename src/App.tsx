import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"
import BackgroundAnimation from "@/components/ui/BackgroundAnimation"
import Hero from "@/components/sections/Hero"
import About from "@/components/sections/About"
import Skills from "@/components/sections/Skills"
import Projects from "@/components/sections/Projects"
import Contact from "@/components/sections/Contact"

function App() {
  return (
    <div className="relative min-h-screen font-sans selection:bg-primary/30 selection:text-primary-foreground">
      <BackgroundAnimation />
      <Navbar />
      
      <main className="flex-1 overflow-hidden">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}

export default App
