import { Github, Linkedin, Send, Mail } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-background border-t border-border py-10 mt-20">
      <div className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row justify-between items-center">
        <div className="mb-6 md:mb-0 text-center md:text-left">
          <h3 className="text-xl font-bold text-primary mb-2">Portfolio</h3>
          <p className="text-sm text-muted-foreground">
            Building cute and modern web experiences.
          </p>
        </div>

        <div className="flex space-x-6">
          <a href="https://github.com/ameturebi" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
            <Github size={20} />
          </a>
          <a href="https://www.linkedin.com/in/ekram-shemsu-issa" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
            <Linkedin size={20} />
          </a>
          <a href="https://t.me/ameturebi" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
            <Send size={20} />
          </a>
          <a href="mailto:ekramshemsuissa@gmail.com" className="text-muted-foreground hover:text-primary transition-colors">
            <Mail size={20} />
          </a>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-8 text-center text-xs text-muted-foreground">
        &copy; {new Date().getFullYear()} My Portfolio. All rights reserved.
      </div>
    </footer>
  )
}
