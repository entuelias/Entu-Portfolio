import { motion } from "framer-motion"
import { Button } from "@/components/ui/Button"
import { ArrowRight } from "lucide-react"

export default function Hero() {
  const titleLine1 = "Backend Developer &"
  const titleLine2 = "Frontend Explorer"

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const typewriterVariants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  }

  const letterVariants = {
    hidden: { opacity: 0, textShadow: "0px 0px 10px #ffffff" },
    visible: {
      opacity: 1,
      textShadow: "0px 0px 0px rgba(255,255,255,0)",
      transition: { duration: 0.2, ease: "easeOut" },
    },
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  }

  return (
    <section className="min-h-screen flex items-center justify-center pt-20 pb-12 px-4 sm:px-6 lg:px-8 relative z-10">
      <motion.div
        className="max-w-3xl mx-auto text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants} className="mb-4">
          <span className="inline-block py-1 px-3 rounded-full bg-primary/20 text-primary-foreground text-sm font-medium mb-4 shadow-sm border border-primary/20">
            Hi there, I'm Entisar
          </span>
        </motion.div>
        
        <motion.h1
          variants={typewriterVariants}
          initial="hidden"
          animate="visible"
          className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 text-foreground flex flex-col items-center justify-center gap-2"
        >
          <span className="inline-block">
            {titleLine1.split("").map((char, index) => (
              <motion.span key={index} variants={letterVariants} className="inline-block">
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
          </span>
          <span className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent pb-2">
            {titleLine2.split("").map((char, index) => (
              <motion.span key={index} variants={letterVariants} className="inline-block">
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
          </span>
        </motion.h1>
        
        <motion.p
          variants={itemVariants}
          className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          I am mainly a backend developer, and building the frontend is my second job. I design robust server architectures while crafting clean, minimal, and playful web experiences on the side.
        </motion.p>
        
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" className="rounded-full w-full sm:w-auto font-medium group" onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>
            View Projects
            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button variant="outline" size="lg" className="rounded-full w-full sm:w-auto font-medium hover:bg-primary/10 hover:text-primary transition-colors border-border" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
            Contact Me
          </Button>
        </motion.div>
      </motion.div>
    </section>
  )
}
