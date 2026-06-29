"use client";

import { motion, useScroll, useTransform } from 'framer-motion';
import { ReactNode, useRef } from 'react';

export function FadeIn({ children, delay = 0, className = "" }: { children: ReactNode, delay?: number, className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.8, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerContainer({ children, className = "" }: { children: ReactNode, className?: string }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-10%" }}
      variants={{
        visible: {
          transition: {
            staggerChildren: 0.2,
          }
        }
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function FadeInItem({ children, className = "" }: { children: ReactNode, className?: string }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] } }
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ParallaxHero({ children, bgImage }: { children: ReactNode, bgImage: string }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  
  return (
    <section ref={ref} className="relative w-full min-h-[720px] md:min-h-[820px] flex items-center justify-center overflow-hidden bg-on-background">
      <motion.div 
        style={{ y }} 
        className="absolute inset-0 z-0"
      >
        <div 
          className="bg-cover bg-center bg-no-repeat w-full h-[120%] opacity-60" 
          style={{ backgroundImage: `url('${bgImage}')`, top: "-10%" }}
        ></div>
      </motion.div>
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-on-background/40 via-on-background/10 to-on-background/70 backdrop-blur-[2px]"></div>
      {children}
    </section>
  );
}
