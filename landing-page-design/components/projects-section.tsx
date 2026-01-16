"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { AnimatedText, AnimatedLine, AnimatedWords } from "@/components/animated-text"

const projects = [
  {
    title: "E-commerce Premium",
    description: "Loja virtual moderna com checkout otimizado e alta taxa de conversão.",
    image: "/modern-ecommerce-dark.png",
  },
  {
    title: "Dashboard Financeiro",
    description: "Painel administrativo com gráficos interativos e UX excepcional.",
    image: "/financial-dashboard-dark-theme-modern.jpg",
  },
  {
    title: "Landing Page SaaS",
    description: "Página de vendas de alta conversão para startup de tecnologia.",
    image: "/saas-landing-page-dark-theme-futuristic.jpg",
  },
  {
    title: "Portfólio Criativo",
    description: "Site portfolio com animações fluidas e design impactante.",
    image: "/creative-portfolio-dark.png",
  },
]

export function ProjectsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="projetos" ref={ref} className="py-24 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <AnimatedLine delay={0}>
            <span className="text-primary font-medium text-sm tracking-wider uppercase mb-4 block">
              <AnimatedText text="Projetos" staggerDelay={0.06} />
            </span>
          </AnimatedLine>

          <AnimatedLine delay={0.1}>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground">
              <AnimatedWords text="Trabalhos que geram" wordDelay={0.12} />
              <span className="text-primary block mt-2">
                <AnimatedText text="resultados" staggerDelay={0.05} delay={0.4} />
              </span>
            </h2>
          </AnimatedLine>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{
                opacity: 0,
                y: 80,
                rotateX: 45,
                scale: 0.8,
              }}
              animate={
                isInView
                  ? {
                      opacity: 1,
                      y: 0,
                      rotateX: 0,
                      scale: 1,
                    }
                  : {}
              }
              transition={{
                duration: 0.9,
                delay: 0.3 + index * 0.2,
                type: "spring",
                stiffness: 60,
                damping: 12,
              }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group cursor-pointer"
              style={{ perspective: "1000px" }}
            >
              <div className="relative rounded-2xl overflow-hidden bg-card border border-border transition-all duration-500 hover:border-primary/50 hover:shadow-[0_20px_60px_-20px] hover:shadow-primary/30">
                {/* Image container */}
                <motion.div
                  className="relative h-56 overflow-hidden"
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : {}}
                  transition={{ delay: 0.5 + index * 0.2, duration: 0.6 }}
                >
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </motion.div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                    <AnimatedText text={project.title} staggerDelay={0.04} delay={0.6 + index * 0.2} />
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    <AnimatedText text={project.description} staggerDelay={0.01} delay={0.7 + index * 0.2} />
                  </p>
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.9 + index * 0.2, duration: 0.5 }}
                  >
                    <Button
                      variant="ghost"
                      className="p-0 h-auto text-primary hover:text-primary/80 hover:bg-transparent group/btn"
                    >
                      <AnimatedText text="Ver projeto" staggerDelay={0.04} delay={1 + index * 0.2} />
                      <ArrowUpRight className="ml-1 h-4 w-4 transition-transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1" />
                    </Button>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
