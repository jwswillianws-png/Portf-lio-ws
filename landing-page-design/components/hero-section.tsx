"use client"

import { motion } from "framer-motion"
import { ArrowRight, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { AnimatedText, AnimatedLine } from "@/components/animated-text"

const WHATSAPP_NUMBER = "5582981840857"
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`

export function HeroSection() {
  const scrollToProjects = () => {
    const projectsSection = document.getElementById("projetos")
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 py-20 overflow-hidden">
      {/* Background grid effect */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,oklch(0.25_0.02_260)_1px,transparent_1px),linear-gradient(to_bottom,oklch(0.25_0.02_260)_1px,transparent_1px)] bg-[size:60px_60px] opacity-20" />

      {/* Radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px]" />

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <AnimatedLine delay={0} className="mb-6">
          <span className="inline-block px-4 py-2 text-sm font-medium text-primary border border-primary/30 rounded-full bg-primary/5">
            <AnimatedText text="GW Studio Code" staggerDelay={0.04} delay={0.2} />
          </span>
        </AnimatedLine>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 text-balance">
          <AnimatedLine delay={0.1}>
            <span className="text-foreground">
              <AnimatedText text="Eu sou " staggerDelay={0.04} delay={0.3} />
            </span>
          </AnimatedLine>
          <AnimatedLine delay={0.2}>
            <span className="text-primary text-glow">
              <AnimatedText text="William Santos" staggerDelay={0.05} delay={0.5} />
            </span>
          </AnimatedLine>
        </h1>

        <AnimatedLine delay={0.4} className="mb-4">
          <p className="text-xl md:text-2xl text-muted-foreground font-medium">
            <AnimatedText text="Programador Web & Fundador da GW Studio Code" staggerDelay={0.02} delay={0.6} />
          </p>
        </AnimatedLine>

        <AnimatedLine delay={0.5} className="mb-10">
          <p className="text-lg text-muted-foreground/80 max-w-2xl mx-auto">
            <AnimatedText
              text="Criação de sites modernos, rápidos e focados em conversão"
              staggerDelay={0.02}
              delay={0.8}
            />
          </p>
        </AnimatedLine>

        <AnimatedLine delay={0.7}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1, duration: 0.5, type: "spring" }}
            >
              <Button
                size="lg"
                onClick={scrollToProjects}
                className="group bg-primary text-primary-foreground hover:bg-primary/90 glow-pulse px-8 py-6 text-lg font-semibold"
              >
                Ver projetos
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.1, duration: 0.5, type: "spring" }}
            >
              <Button
                size="lg"
                variant="outline"
                onClick={() => window.open(WHATSAPP_URL, "_blank")}
                className="border-primary/50 text-foreground hover:bg-primary/10 hover:border-primary px-8 py-6 text-lg font-semibold group bg-transparent"
              >
                <MessageCircle className="mr-2 h-5 w-5 transition-transform group-hover:scale-110" />
                Entrar em contato
              </Button>
            </motion.div>
          </div>
        </AnimatedLine>

        {/* Floating elements */}
        <motion.div
          className="absolute top-20 left-10 w-20 h-20 border border-primary/20 rounded-lg"
          animate={{
            rotate: [0, 90, 180, 270, 360],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-16 h-16 border border-primary/30 rounded-full"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        />
      </div>
    </section>
  )
}
