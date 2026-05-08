import { ExternalLink, GitCommit, ArrowRight} from "lucide-react"


const  projects = [
    {
        id: 1,
        title:"Renewable Energy Landing Page",
        description:"A responsive landing page built with vanilla JavaScript, HTML, CSS, Bootstrap, and AOS.",
        image: "./projects/project1.png",
        tags: ["JavaScript", "HTML", "CSS", "Bootstrap", "AOS", "jQuery",],
        demoUrl: "https://eco-dusky.vercel.app/",
        githubUrl: "#"
    },

    {
        id: 2,
        title:"React Travel/Tour Page",
        description: "A responsive landing page built with React, react-router-dom, and Tailwind CSS.",
        image: "./projects/project2.png",
        tags:  ["React", "react-router-dom", "Tailwind CSS"],
        demoUrl: "https://tour-murex.vercel.app/home",
        githubUrl: "#"
    },

        {
            id: 3,
            title: " Business Consulting Firm  age",
            description: "A responsive landing page built with vanilla JavaScript, HTML, CSS, Bootstrap, and AOS.",
            image: "./projects/project3.png",
            tags: ["JavaScript", "HTML", "CSS", "Bootstrap", "AOS", "jQuery"],
            demoUrl: "https://Consultwise-eight.vercel.app",
            githubUrl: "#"
        }
]





export const ProjectsSection = () => {
    return (
        <section id="projects" className="py-24 p-4 relative">
           < div className="container mx-auto">
           <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center"> Featured <span className="text-primary ">Projects</span></h2>
          

          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Here are some of the projects I've worked on recently. Each project was carefully crafted with attention to detail, performance, and user experience.

          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, key) => (
                <div key={key} className=" group bg-card rounded-lg shadow-xs overflow-hidden card-hover">
                    <div className="h-48 overflow-hidden">
                        <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:110" />
                    </div>

                    <div>
                         <div className="flex flex-wrap gap-2 mb-4 p-6">
                            {project.tags.map((tag, index) => (
                           <span key={index} className="px-2 py-1 text-xs font-medium rounded-full border bg-secondary text-secondary-foreground" >
                            {tag}
                           </span>
                            ))}
                         </div>
                    </div>

                    <h3 className="text-xl font-sebold mb-1">{project.title}</h3>
                    <p className="text-muted-foreground text-sm mb-4">{project.description}</p>
                    <div className="flex justify-between item-center">
                        <div className="flex space-x-3">
                            <a href={project.demoUrl}
                            target="blank"
                             className="text-foreground/80 hover:text-primary transition-colors duration-300">
                                    
                                <ExternalLink  size={20} />
                            </a>

                             <a  href={project.githubUrl}
                              target="_blank"
                               className="text-foreground/80 hover:text-primary transition-colors duration-300">
                                <GitCommit size={20} />

                            </a>
                        </div>
                        
                    </div>
                </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a className= "cosmic-button  w-fit flex items-center mx-auto gap-2" href="https://github.com/moon650" target="_blank" rel="noopener noreferrer">
                Check My  Github <ArrowRight size={16} className="inline-block ml-2" />
            </a>
          </div>
           </div>


        </section>
    )
}