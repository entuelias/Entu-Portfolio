import { motion } from "framer-motion"
import { Button } from "@/components/ui/Button"
import { FileText, Download } from "lucide-react"

export default function About() {
  const cvLink = "https://docs.google.com/document/d/1uDBLTDQsOPFqwaRFLrVl5_KNh8vEqO1JQu-pUwY-9eY/edit?tab=t.0";
  const pdfLink = "https://docs.google.com/document/d/1uDBLTDQsOPFqwaRFLrVl5_KNh8vEqO1JQu-pUwY-9eY/export?format=pdf";

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="flex flex-col md:flex-row gap-12 items-center"
      >
        <div className="w-full md:w-1/2">
          <div className="relative w-64 h-64 md:w-80 md:h-80 mx-auto">
            <div className="absolute inset-0 bg-primary/20 rounded-full blur-2xl animate-pulse"></div>
            <img
              src="/avatar.png"
              alt="Avatar"
              className="relative z-10 w-full h-full object-cover rounded-3xl rotate-3 hover:rotate-0 transition-transform duration-500 border-4 border-white dark:border-gray-800 shadow-xl"
            />
          </div>
        </div>
        
        <div className="w-full md:w-1/2 space-y-6 text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            About Me
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            I'm a Backend-focused Software Engineering student with approximately three years of hands-on experience in development and problem solving. I have a strong ability to analyze real-world problems, simplify complex tasks, and build practical, efficient solutions.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            I consider myself a consistent self-learner with a disciplined work ethic, highly committed to continuous skill improvement and structured planning. From designing clean backend architectures to building responsive frontends, I love turning ideas into high-quality digital experiences.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 pt-4">
            <a href={cvLink} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
              <Button className="w-full rounded-full gap-2 group shadow-md shadow-primary/20">
                <FileText className="w-4 h-4 group-hover:scale-110 transition-transform" />
                View CV
              </Button>
            </a>
            <a href={pdfLink} className="w-full sm:w-auto">
              <Button variant="outline" className="w-full rounded-full gap-2 group border-primary/20 hover:bg-primary/5">
                <Download className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
                Download PDF
              </Button>
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
