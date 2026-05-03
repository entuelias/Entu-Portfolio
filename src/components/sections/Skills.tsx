import { motion } from "framer-motion"
import { Badge } from "@/components/ui/Badge"
import { Server, Layout, Settings } from "lucide-react"

export default function Skills() {
  const skillCategories = [
    {
      title: "Backend Engineering",
      icon: <Server className="w-6 h-6 text-primary" />,
      skills: ["Node.js", "NestJS", "REST APIs", "GraphQL", "PostgreSQL", "Prisma ORM"],
      delay: 0.1,
    },
    {
      title: "Frontend Development",
      icon: <Layout className="w-6 h-6 text-primary" />,
      skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Redux", "Zustand"],
      delay: 0.2,
    },
    {
      title: "Architecture & Systems",
      icon: <Settings className="w-6 h-6 text-primary" />,
      skills: ["System Architecture", "Git", "Docker", "Linux", "JWT/OAuth2", "DSA"],
      delay: 0.3,
    }
  ];

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto relative z-10 text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          My Toolkit
        </h2>
        <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
          A curated selection of the technologies I use to build scalable, efficient, and user-centric applications.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          {skillCategories.map((category) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: category.delay }}
              whileHover={{ y: -5 }}
              className="bg-card border border-border/50 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col h-full bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-primary/10 rounded-xl">
                  {category.icon}
                </div>
                <h3 className="text-xl font-semibold text-card-foreground">
                  {category.title}
                </h3>
              </div>
              
              <div className="flex flex-wrap gap-2 mt-auto">
                {category.skills.map((skill) => (
                  <Badge 
                    key={skill} 
                    variant="secondary" 
                    className="px-3 py-1.5 text-sm font-medium bg-secondary/50 hover:bg-secondary/80 transition-colors cursor-default"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
