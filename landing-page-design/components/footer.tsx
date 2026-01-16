"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { AnimatedText } from "@/components/animated-text"

export function Footer() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })

  return (
    <footer ref={ref} className="py-8 px-6 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-muted-foreground">
            <AnimatedText text="© 2025 " staggerDelay={0.05} />
            <span className="text-primary font-medium">
              <AnimatedText text="GW Studio Code" staggerDelay={0.04} delay={0.2} />
            </span>
            <AnimatedText text=" — Desenvolvido por " staggerDelay={0.03} delay={0.5} />
            <span className="text-foreground font-medium">
              <AnimatedText text="William Santos" staggerDelay={0.04} delay={0.8} />
            </span>
          </p>
        </motion.div>
      </div>
    </footer>
  )
}
