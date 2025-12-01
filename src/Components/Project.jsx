const projects =[
  {
    id:1,
    title:"Book API",
    description: "A Web API for books. You'll handle a book database using all the standard CRUD operations that a complete Web API needs. (C# .NET WEB API)",
    image:"./projects/BookWebAPI.png",
    url:"#",
    tags:["C#",".NET","Entity Framework", "Swagger"]
  },
  {
    id:2,
    title:"Basic To-Do",
    description: "Basic To-Do with React only",
    image:"/projects/BasicToDo.png",
    url:"#",
    tags:["React","Vite"],
  },
  {
    id:3,
    title:"QuickAccess",
    description: "A simple project written in C# with the goal of speeding up access to frequently used applications, websites, and folders on a home computer.",
    image:"/projects/QuickAccess.png",
    url:"#",
    tags:["C#",".NET Framework", "Forms"]
  }
]

export const Project =()=>{
  return <section id="projects" className="py-24 px-2 relative">
    <div className="container mx-auto max-w-7xl">
      <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
        The newest <span className="text-primary"> projects on the shelf</span>
      </h2>
      <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
        Here are some recent projects where I enjoyed learning the technology / enjoyed developing the project itself. 
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, key)=>(
          <div key={key} className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover">
            <div className="h-59 overflow-hidden">
              <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"/>
            </div>

            <div className="p-6">
              <div className="flex flex-wrap gap-3 mb-4">
                {project.tags.map((tag, key)=>(
                  <span key={key} className="px-2 py-1 text-xs font-medium rounded-full bg-primary/80 text-secondary">{tag}</span>
                ))}
              </div>
            </div>
            <h3 className="text-xl font-semibold mb-1 text-secondary">{project.title}</h3>
            <p className="text-muted-foreground text-sm mb-4">{project.description}</p>
            <div className="flex space-x-3">
              <a href={project.url} className="text-primary px-2 py-2 transition-colors duration-300">
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
}