"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Layout, Building2, User, Gauge } from "lucide-react"
import { AnimatedText, AnimatedLine, AnimatedWords } from "@/components/animated-text"

const services = [
  {
    icon: Layout,
    title: "Landing Pages",
    description: "Páginas de alta conversão com design moderno e otimizadas para resultados.",
  },
  {
    icon: Building2,
    title: "Sites Institucionais",
    description: "Presença digital profissional que transmite credibilidade e autoridade.",
  },
  {
    icon: User,
    title: "Portfólios Profissionais",
    description: "Showcases elegantes que destacam seu trabalho e conquistam clientes.",
  },
  {
    icon: Gauge,
    title: "Otimização e Performance",
    description: "Sites rápidos, responsivos e otimizados para SEO e conversão.",
  },
]

export function ServicesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <AnimatedLine delay={0}>
            <span className="text-primary font-medium text-sm tracking-wider uppercase mb-4 block">
              <AnimatedText text="Serviços" staggerDelay={0.06} />
            </span>
          </AnimatedLine>

          <AnimatedLine delay={0.1}>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground">
              <AnimatedWords text="Soluções completas para" wordDelay={0.12} />
              <span className="text-primary block mt-2">
                <AnimatedText text="seu negócio" staggerDelay={0.05} delay={0.4} />
              </span>
            </h2>
          </AnimatedLine>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50, rotateY: index % 2 === 0 ? -10 : 10 }}
              animate={isInView ? { opacity: 1, x: 0, rotateY: 0 } : {}}
              transition={{
                duration: 0.8,
                delay: 0.3 + index * 0.15,
                type: "spring",
                stiffness: 80,
              }}
              whileHover={{ scale: 1.02, y: -5 }}
              className="group cursor-pointer"
            >
              <div className="relative p-8 rounded-2xl bg-card border border-border overflow-hidden transition-all duration-500 hover:border-primary/50 hover:shadow-[0_0_40px_-10px] hover:shadow-primary/30">
                {/* Hover glow effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-primary/0 group-hover:from-primary/5 group-hover:to-transparent transition-all duration-500" />

                <div className="relative z-10 flex items-start gap-6">
                  <motion.div
                    className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors duration-300"
                    initial={{ scale: 0, rotate: -90 }}
                    animate={isInView ? { scale: 1, rotate: 0 } : {}}
                    transition={{ delay: 0.5 + index * 0.15, type: "spring", stiffness: 200 }}
                  >
                    <service.icon className="w-8 h-8 text-primary" />
                  </motion.div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                      <AnimatedText text={service.title} staggerDelay={0.04} delay={0.6 + index * 0.15} />
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      <AnimatedText text={service.description} staggerDelay={0.01} delay={0.7 + index * 0.15} />
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
