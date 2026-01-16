"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { MessageCircle, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { AnimatedText, AnimatedLine, AnimatedWords } from "@/components/animated-text"

const WHATSAPP_NUMBER = "5582981840857"
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`

export function CTASection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="py-24 px-6 relative">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 50 }}
          animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
          transition={{ duration: 0.8, type: "spring", stiffness: 80 }}
          className="relative rounded-3xl overflow-hidden"
        >
          {/* Background with gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-card to-card" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,oklch(0.25_0.02_260)_1px,transparent_1px),linear-gradient(to_bottom,oklch(0.25_0.02_260)_1px,transparent_1px)] bg-[size:40px_40px] opacity-30" />

          {/* Glowing orb */}
          <motion.div
            className="absolute -top-20 -right-20 w-60 h-60 bg-primary/30 rounded-full blur-[100px]"
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          />

          <div className="relative z-10 p-12 md:p-16 text-center">
            <AnimatedLine delay={0.2} className="mb-6">
              <h2 className="text-3xl md:text-5xl font-bold text-foreground text-balance">
                <AnimatedWords text="Vamos criar algo" wordDelay={0.1} delay={0.3} />
                <span className="text-primary text-glow block mt-2">
                  <AnimatedText text="profissional" staggerDelay={0.04} delay={0.6} />
                </span>
                <span className="block mt-2">
                  <AnimatedWords text="para o seu negócio?" wordDelay={0.1} delay={0.9} />
                </span>
              </h2>
            </AnimatedLine>

            <AnimatedLine delay={0.5} className="mb-10">
              <p className="text-muted-foreground text-lg max-w-xl mx-auto">
                <AnimatedText
                  text="Entre em contato e descubra como posso ajudar a transformar sua presença digital."
                  staggerDelay={0.015}
                  delay={1.1}
                />
              </p>
            </AnimatedLine>

            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.8 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ delay: 1.4, duration: 0.6, type: "spring", stiffness: 150 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Button
                size="lg"
                onClick={() => window.open(WHATSAPP_URL, "_blank")}
                className="group bg-primary text-primary-foreground hover:bg-primary/90 glow-pulse px-8 py-6 text-lg font-semibold"
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                <AnimatedText text="Falar no WhatsApp" staggerDelay={0.03} delay={1.5} />
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
