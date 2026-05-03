import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { Textarea } from "@/components/ui/Textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card"
import { CheckCircle2 } from "lucide-react"

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("https://formsubmit.co/ajax/ekramshemsuissa@gmail.com", {
        method: "POST",
        headers: {
          'Accept': 'application/json'
        },
        body: formData
      });

      if (response.ok) {
        setIsSuccess(true);
        form.reset();
        setTimeout(() => setIsSuccess(false), 5000);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <Card className="border-2 border-primary/10 shadow-lg shadow-primary/5">
          <CardHeader className="text-center pb-2">
            <CardTitle className="text-3xl font-bold">Get in Touch</CardTitle>
            <CardDescription className="text-base mt-2">
              Have a project in mind or just want to say hi? I'd love to hear from you.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isSuccess && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mb-6 p-4 rounded-lg bg-green-500/10 border border-green-500/20 text-green-600 dark:text-green-400 flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="w-5 h-5" />
                <p className="font-medium">Message sent successfully! I'll get back to you soon.</p>
              </motion.div>
            )}
            
            <form onSubmit={handleSubmit} action="https://formsubmit.co/ekramshemsuissa@gmail.com" method="POST" className="space-y-6 mt-6">
              {/* Formsubmit configuration (optional but good practice) */}
              <input type="hidden" name="_subject" value="New Contact Form Submission - Portfolio!" />
              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_template" value="table" />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                    Name
                  </label>
                  <Input id="name" name="name" placeholder="John Doe" required disabled={isSubmitting} className="bg-background/50 focus:bg-background transition-colors" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                    Email
                  </label>
                  <Input id="email" name="email" type="email" placeholder="john@example.com" required disabled={isSubmitting} className="bg-background/50 focus:bg-background transition-colors" />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                  Message
                </label>
                <Textarea 
                  id="message" 
                  name="message"
                  placeholder="How can I help you?" 
                  required
                  disabled={isSubmitting}
                  className="min-h-[120px] bg-background/50 focus:bg-background transition-colors resize-none" 
                />
              </div>
              <Button type="submit" disabled={isSubmitting} className="w-full h-12 text-md rounded-xl">
                {isSubmitting ? "Sending..." : "Send Message"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </section>
  )
}
