
import { motion } from "framer-motion";
export const Skills =()=>{
  const skills=[
    // Advanced
    {name:"C#", level:"Advanced", category:"back-end"},
    {name:"PHP", level:"Advanced", category:"back-end"},
    {name:"HTML5", level:"Advanced", category:"front-end"},
    {name:"CSS3", level:"Advanced", category:"front-end"},
    {name:"JavaScript", level:"Advanced", category:"front-end"},
    {name:"MySQL/SQL", level:"Advanced", category:"database"},
    // Intermediary
    {name:".NET", level:"Intermediary", category:"back-end"},
    {name:"GitHub", level:"Intermediary", category:"tools"},
    {name:"VS Code", level:"Intermediary", category:"tools"},
    {name:"Visual Studio", level:"Intermediary", category:"tools"},
    // Learning
    {name:"Entity Framework", level:"Learning", category:"back-end"},
    {name:"React", level:"Learning", category:"front-end"},
    {name:"Tailwindcss", level:"Learning", category:"front-end"}
  ]

  const neonColors=[
    "#47289D", // indigo
    "#1F0F5C", // deep twilight
    "#25726E", // pine Blue
    "#15BABC", // tropical Teal
    "#83F2DF", // turquoise
    "#C26100", // orange
  ]
  return (
    <section id="skills" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          Some of my <span className="text-primary">skills</span>
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-10 place-items-center">
          {skills.map((skill, key)=>{
            const neon = neonColors[key % neonColors.length];
            return(
              <motion.div
              key={key}
              initial={{opacity:0, sacale:0.6}}
              whileInView={{opacity:1, scale:1}}
              transition={{duration: 0.6, delay: key*0.08}}
              viewport={{once: true}}
              className="relative w-32 h-32 border-2 flex flex-col item-center justify-center rounded-full hover:scale-110 transition-transform"
              style={{
                borderColor:neon,
                boxShadow:`0 0 10px 6px ${neon}`,
                background:`transparent`
              }}
              >
                <div className="text-1xl font-bold" style={{color:neon}}>
                  {skill.level}
                </div>
                <div className="text-sm mt-1 uppercase tracking-wide">
                  {skill.name}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}