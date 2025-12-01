import { Building, Database } from "lucide-react"

export const Contact=()=>{
  return <section id="contact" className="py-24 px-4 relative">
    <div className="container mx-auto max-w-2xl">
      <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center text-secondary">
        Get In <span className="text-primary">Touch</span>
      </h2>
      <p className="text-center text-secondary mb-12 max-w-2xl mx-auto">
        Need help with a project or want to collaborate? Get in touch with me, I'd be happy to help.
      </p>
      <div className="grid grid-cols-2 md:grid-cols-1 gap-12">
        <div className="space-y-8 flex justify-around">
          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <div className="p-3 rounded-full bf-primary">
                <Database className="h-6 w-6 text-primary"/>
              </div>
              <div>
                <h4 className="font-medium">GitHub</h4>
                <a href="#contact" className="text-secondary hover:text-primary transition-colors">GitHub repository</a>
              </div>
            </div>
          </div>

          <div className="space-y-6 justify-center">
            <div className="flex items-start space-x-4">
              <div className="p-3 rounded-full bf-primary">
                <Building className="h-6 w-6 text-primary"/>
              </div>
              <div>
                <h4 className="font-medium">LinkedIn</h4>
                <a href="#contact" className="text-secondary hover:text-primary transition-colors">LinkedIn Profile</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
}