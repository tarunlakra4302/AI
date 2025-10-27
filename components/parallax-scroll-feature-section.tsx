'use client'

import { useRef } from "react"
import { motion, useScroll, useTransform } from 'framer-motion'
import { cn } from "@/lib/utils";
import { useState } from "react";

export const Component = () => {
    // Array of section data
    const sections = [
        {
            id: 1,
            title: "About VoiceGuardAI",
            description: "Pioneering the future of digital authenticity through advanced AI technology and unwavering commitment to truth.",
            imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=800&fit=crop',
            reverse: false
        },
        {
            id: 2,
            title: "Our Story",
            description: "Our mission is to safeguard digital truth in an era of synthetic media, empowering organizations to maintain authenticity and trust.",
            imageUrl: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=800&fit=crop',
            reverse: true
        }
    ]

    // Create refs and animations for each section
    const sectionRefs = sections.map(() => useRef(null));
    
    const scrollYProgress = sections.map((_, index) => {
        return useScroll({
            target: sectionRefs[index],
            offset: ["start end", "center start"]
        }).scrollYProgress;
    });

    // Create animations for each section
    const opacityContents = scrollYProgress.map(progress =>
        useTransform(progress, [0, 0.5], [0, 1])
    );

    const clipProgresses = scrollYProgress.map(progress =>
        useTransform(progress, [0.1, 0.5], ["inset(0 100% 0 0)", "inset(0 0% 0 0)"])
    );

    const translateContents = scrollYProgress.map(progress =>
        useTransform(progress, [0, 1], [-50, 0])
    );

  return (
    <div className="bg-background py-20">
       <div className="flex flex-col md:px-0 px-10 gap-0">
            {sections.map((section, index) => (
                <div
                    key={section.id}
                    ref={sectionRefs[index]}
                    className={`min-h-[40vh] flex items-start justify-center md:gap-60 gap-20 py-12 ${section.reverse ? 'flex-row-reverse' : ''}`}
                >
                    <motion.div style={{ y: translateContents[index] }}>
                        <div className="text-4xl md:text-6xl max-w-sm font-bold text-foreground">{section.title}</div>
                    </motion.div>
                    <motion.div
                        style={{
                            opacity: opacityContents[index],
                            clipPath: clipProgresses[index],
                        }}
                        className="relative max-w-2xl"
                    >
                        <p className="text-muted-foreground text-lg leading-relaxed">
                            {section.description}
                        </p>
                    </motion.div>
                </div>
            ))}
        </div>
    </div>
  );
};
