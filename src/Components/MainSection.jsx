import { ArrowDown } from "lucide-react"

export const MainSection = () => {
  return <section id="home"
    className="relative min-h-screen flex flex-col items-center justify-center px-4">
    <div className="container max-w-4x1 mx-auto text-center z-10">
      <div className="space-y-6">
        <h1 className="tex-4xl md:text-6xl font-bold">
          <span className="opacity-0 animate-fade-in">Hey, I'm</span>
          <span className="text-primary opacity-0 animate-fade-in-delay-1"> Kaue </span>
          <span className="text-gradient opacity-0 animate-fade-in-delay-2"> Software developer</span>
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground max-2-2xl mx-auto opacity-0 animate-fade-in-delay-3">
          I'm a Full-stack programmer with 8 years of hands-on experience. Would you like to see my projects?
        </p>
      </div>
      <div className="pt-4 opacity-0 animate-fade-in-delay-4">
        <a href="#" className="px-6 py-2 rounded-full bg-primary/80 text-primary-foreground font-medium transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,100,102,0.5)] hover:scale-10s active:scale-95">Visit Projects</a>
      </div>
    </div>
    <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce">
      <span>Scroll down here, I doubt it.</span>
      <ArrowDown className="h-6 w-6 text-primary"/>
    </div>
  </section>
}