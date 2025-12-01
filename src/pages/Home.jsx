import { BackgroundAnimation } from "@/Components/Background"
import { Navbar } from "@/Components/Navbar"
import { ThemeToggle } from "@/Components/ThemeToggle"
import { MainSection } from "@/Components/MainSection"
import { AboutSection } from "@/Components/About"
import { Skills } from "@/Components/Skills"
import { Project } from "@/Components/Project"
import { Contact } from "@/Components/Contact"
import { Footer } from "@/Components/Footer"

export const Home = () =>{
  return(
  <div className="min-h-screen bg-background text-secondary overflow-x-hidden">
    {/* Theme toggle */}
    <ThemeToggle />
    {/* Background effect */}
    <BackgroundAnimation />
    {/* Navbar */}
    <Navbar />
    {/* Main Content */}
    <main>
      <MainSection />
      <AboutSection />
      <Skills />
      <Project />
      <Contact />
    </main>
    {/* Footer */}
    <Footer />
  </div>
  )
}