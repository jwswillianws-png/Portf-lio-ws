"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Code2, Zap, Target } from "lucide-react"
import { AnimatedText, AnimatedLine, AnimatedWords } from "@/components/animated-text"

const highlights = [
  {
    icon: Code2,
    title: "Programador Web",
    description: "Especializado em tecnologias modernas",
  },
  {
    icon: Zap,
    title: "Performance",
    description: "Sites rápidos e otimizados",
  },
  {
    icon: Target,
    title: "Conversão",
    description: "Design focado em resultados",
  },
]

export function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="py-24 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <AnimatedLine delay={0}>
            <span className="text-primary font-medium text-sm tracking-wider uppercase mb-4 block">
              <AnimatedText text="Sobre mim" staggerDelay={0.05} />
            </span>
          </AnimatedLine>

          <AnimatedLine delay={0.1} className="mb-6">
            <h2 className="text-3xl md:text-5xl font-bold text-foreground">
              <AnimatedWords text="Transformando ideias em" wordDelay={0.1} />
              <span className="text-primary block mt-2">
                <AnimatedText text="experiências digitais" staggerDelay={0.03} delay={0.4} />
              </span>
            </h2>
          </AnimatedLine>

          <AnimatedLine delay={0.3}>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
              <AnimatedText
                text="Sou um programador web apaixonado por criar soluções digitais que combinam design elegante, performance excepcional e foco total em conversão."
                staggerDelay={0.01}
                delay={0.5}
              />
            </p>
          </AnimatedLine>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {highlights.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 50, rotateY: -15 }}
              animate={isInView ? { opacity: 1, y: 0, rotateY: 0 } : {}}
              transition={{
                duration: 0.8,
                delay: 0.6 + index * 0.2,
                type: "spring",
                stiffness: 100,
              }}
              className="group"
            >
              <div className="relative p-8 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-500 hover:bg-primary/5">
                <motion.div
                  className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors"
                  initial={{ scale: 0, rotate: -180 }}
                  animate={isInView ? { scale: 1, rotate: 0 } : {}}
                  transition={{ delay: 0.8 + index * 0.2, type: "spring", stiffness: 200 }}
                >
                  <item.icon className="w-7 h-7 text-primary" />
                </motion.div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  <AnimatedText text={item.title} staggerDelay={0.04} delay={0.9 + index * 0.2} />
                </h3>
                <p className="text-muted-foreground">
                  <AnimatedText text={item.description} staggerDelay={0.02} delay={1 + index * 0.2} />
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
