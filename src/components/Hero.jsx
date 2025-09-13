import React from 'react'
import { motion } from 'framer-motion'

export default function Hero({title, subtitle, cta}){
  return (
    <section className="py-20 bg-gradient-to-b from-white to-slate-50">
      <div className="container-centered text-center">
        <motion.h1 initial={{opacity:0, y:8}} animate={{opacity:1, y:0}} className="text-3xl md:text-5xl font-extrabold">{title}</motion.h1>
        <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.1}} className="mt-4 max-w-2xl mx-auto text-slate-600">{subtitle}</motion.p>
        <div className="mt-8 flex justify-center gap-4">
          {cta}
        </div>
      </div>
    </section>
  )
}
