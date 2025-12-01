import { Code, Braces, Database } from "lucide-react"

export const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-4 relative">
      <div className="container mx-auto mx-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          <span className="text-primary">Know me </span> a little bit better
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="sapce-y-6">
            <h3 className="text-2xl font-semibold">Software & Web Developer</h3>
            <p className="text-muted-foreground">Full-stack programmer with 8 years of hands-on experience.
              Throughout all these years, I have dedicated myself to learning various technologies,
              from programming languages and frameworks to application design patterns.
            </p>
            <p className="text-muted-foreground">
              I am seeking an opportunity as a Full-Stack Developer to apply my knowledge in C#, .NET
              and databases, contributing to the team's growth and improving my technical skills.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
              <a href="#contact" className="px-6 py-2 rounded-full bg-primary/80 text-primary-foreground font-medium transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,100,102,0.5)] hover:scale-10s active:scale-95">Contact me</a>
              <a href="#about" className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300">LinkedIn</a>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

            <div className="group perspective w-full h-48">
              <div className="relative w-full h-full transition-transform duration-700 transform-style-preserve-3d">
                <div className="absolute inset-0 bg-linear-to-r from-purple-800 to-purple-950 text-white rounded-full flex flex-col justify-center item-enter px-4 backface-hidden">
                  <Braces className="h-8 w-8 mb-2"/>
                  <h4 className="text-lg font-bold">API - C# & .NET</h4>
                </div>
              </div>
            </div>

            <div className="group perspective w-full h-48">
              <div className="relative w-full h-full transition-transform duration-700 transform-style-preserve-3d">
                <div className="absolute inset-0 bg-linear-to-r from-orange-800 to-orange-950 text-white rounded-full flex flex-col justify-center item-enter px-4 backface-hidden">
                  <Database className="h-8 w-8 mb-2"/>
                  <h4 className="text-lg font-bold">Database - SQL & MySQL</h4>
                </div>
              </div>
            </div>

            <div className="group perspective w-full h-48">
              <div className="relative w-full h-full transition-transform duration-700 transform-style-preserve-3d">
                <div className="absolute inset-0 bg-linear-to-r from-cyan-800 to-cyan-950 text-white rounded-full flex flex-col justify-center item-enter px-4 backface-hidden">
                  <Code className="h-8 w-8 mb-2"/>
                  <h4 className="text-lg font-bold">Web Development - React & JS</h4>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )


}