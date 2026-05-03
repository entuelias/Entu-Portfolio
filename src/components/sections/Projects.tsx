import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/Card"
import { Badge } from "@/components/ui/Badge"
import { ExternalLink, Github } from "lucide-react"

export default function Projects() {
  const projects = [
    {
      title: "Author Portfolio & Digital Library",
      description: "A comprehensive digital library system and personal portfolio for authors. Features book management, detailed author profiles, and an elegant reading interface.",
      image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&q=80",
      tags: ["React", "Node.js", "MongoDB", "Tailwind CSS"],
      github: "https://github.com/ameturebi/DigitalLibrarySystemAndPortifolio",
      demo: "https://digital-library-system-and-portifol.vercel.app/"
    },
    {
      title: "SafeNet Shield",
      description: "An AI-enhanced digital safety platform and Chrome extension designed to protect women and youth by detecting harmful websites, malicious text, and manipulated images.",
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80",
      tags: ["React", "Node.js", "AI", "Chrome Extension"],
      github: "https://github.com/ameturebi/SafeNet",
      demo: "#"
    },
    {
      title: "SAVE HEAVEN",
      description: "A secure, privacy-aware web application designed to provide a confidential platform for reporting domestic violence incidents and accessing vital support resources.",
      image: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=800&q=80",
      tags: ["JavaScript", "HTML5", "CSS3", "Bootstrap", "jQuery"],
      github: "https://github.com/ameturebi/DomesticeViolenceReportingSystem",
      demo: "#"
    },
    {
      title: "Restaurant Order Management System",
      description: "A real-time order management application featuring dynamic menu fetching, order tracking, and an interactive, user-friendly interface tailored to both customers and restaurant staff.",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
      tags: ["React", "API Integration", "Frontend", "UI/UX"],
      github: "https://github.com/ameturebi/Restaurant_Order_Management_System_2024_25",
      demo: "https://customer-kappa-opal.vercel.app/"
    },
    {
      title: "Guardian App",
      description: "An emergency contact and medical information Android app. Features secure authentication and local database storage (SQLite) to ensure users can quickly and safely access critical health data during emergencies.",
      image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80",
      tags: ["Android", "SQLite", "Authentication", "UI/UX"],
      github: "https://github.com/entuelias/Guardian-App",
      demo: "#"
    }
  ]

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-12">
          Featured Projects
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="h-full flex flex-col overflow-hidden border-2 border-transparent hover:border-primary/20 transition-colors duration-300 shadow-sm hover:shadow-xl hover:shadow-primary/5">
                <div className="h-48 overflow-hidden relative group">
                  <div className="absolute inset-0 bg-primary/20 mix-blend-overlay z-10 group-hover:bg-transparent transition-colors duration-300"></div>
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <CardHeader>
                  <CardTitle>{project.title}</CardTitle>
                  <CardDescription className="line-clamp-3 mt-2">{project.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map(tag => (
                      <Badge key={tag} variant="outline" className="bg-background">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
                <CardFooter className="flex gap-4 border-t pt-4">
                  <a 
                    href={project.github} 
                    target={project.github !== "#" ? "_blank" : undefined}
                    rel={project.github !== "#" ? "noopener noreferrer" : undefined}
                    className="flex items-center text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <Github size={16} className="mr-1" /> Code
                  </a>
                  <a 
                    href={project.demo} 
                    target={project.demo !== "#" ? "_blank" : undefined}
                    rel={project.demo !== "#" ? "noopener noreferrer" : undefined}
                    className="flex items-center text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
                  >
                    <ExternalLink size={16} className="mr-1" /> Live Demo
                  </a>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
