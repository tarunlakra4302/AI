"use client";

import React from 'react';
import { motion } from "framer-motion";
import { Users } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Footer7 } from "@/components/footer-7";
import { FaTwitter, FaLinkedin, FaGithub, FaYoutube } from "react-icons/fa";

export default function CaseStudiesPage() {
  const caseStudies = [
    {
      title: "Global Media Corporation Prevents $2M in Deepfake Fraud",
      company: "Fortune 500 Media Company",
      industry: "Media & Entertainment",
      result: "99.9% reduction in fraudulent content",
      description: "Learn how a leading media organization implemented VoiceGuard AI to protect their content distribution platform from deepfake attacks, preventing millions in potential fraud.",
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=600&fit=crop",
      metrics: [
        { label: "Fraud Prevention", value: "$2M+" },
        { label: "Detection Rate", value: "99.9%" },
        { label: "Processing Time", value: "<2s" }
      ]
    },
    {
      title: "Financial Institution Secures Voice Authentication System",
      company: "Major Banking Group",
      industry: "Financial Services",
      result: "Zero voice-cloning incidents in 12 months",
      description: "Discover how a top-tier bank deployed our audio detection technology to protect customer accounts from voice cloning attacks and secure their phone banking system.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
      metrics: [
        { label: "Accounts Protected", value: "5M+" },
        { label: "Attacks Blocked", value: "15K+" },
        { label: "Uptime", value: "99.99%" }
      ]
    },
    {
      title: "Social Media Platform Combats Misinformation",
      company: "Leading Social Network",
      industry: "Technology",
      result: "70% reduction in fake content",
      description: "See how a major social media platform integrated our multi-modal detection system to identify and flag manipulated media before it spreads.",
      image: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=800&h=600&fit=crop",
      metrics: [
        { label: "Daily Scans", value: "100M+" },
        { label: "Fake Content Reduced", value: "70%" },
        { label: "User Reports Down", value: "60%" }
      ]
    }
  ];

  return (
    <>
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <div className="flex justify-center mb-6">
              <Users className="w-16 h-16 text-primary" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Case Studies
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Real-world success stories and implementation examples
            </p>
          </motion.div>

          <div className="max-w-6xl mx-auto mt-16 space-y-12">
            {caseStudies.map((study, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="bg-card border rounded-2xl overflow-hidden"
              >
                <div className="grid md:grid-cols-2 gap-0">
                  <div className="relative h-64 md:h-auto">
                    <img
                      src={study.image}
                      alt={study.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-8">
                    <div className="flex items-center gap-2 mb-4">
                      <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                        {study.industry}
                      </span>
                    </div>
                    <h2 className="text-2xl font-bold mb-3">{study.title}</h2>
                    <p className="text-muted-foreground mb-4 font-medium">
                      {study.company}
                    </p>
                    <p className="text-muted-foreground mb-6">
                      {study.description}
                    </p>

                    <div className="grid grid-cols-3 gap-4 mb-6">
                      {study.metrics.map((metric, idx) => (
                        <div key={idx} className="text-center">
                          <div className="text-2xl font-bold text-primary mb-1">
                            {metric.value}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {metric.label}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="pt-4 border-t">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-primary">
                          {study.result}
                        </span>
                        <Link href="#" className="text-primary hover:underline text-sm font-medium">
                          Read Full Case Study →
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="text-center mt-12"
          >
            <Link href="/contact" className={buttonVariants({ size: "lg" })}>
              Become a Case Study
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer7
        logo={{
          url: "/",
          src: "",
          alt: "VoiceGuard AI",
          title: "VoiceGuard AI",
        }}
        description="Pioneering the future of digital authenticity through advanced AI technology. Protecting organizations from deepfakes and synthetic media with enterprise-grade detection."
        sections={[
          {
            title: "Solutions",
            links: [
              { name: "Audio Detection", href: "/solutions/audio-detection" },
              { name: "Video Analysis", href: "/solutions/video-analysis" },
              { name: "Image Verification", href: "/solutions/image-verification" },
              { name: "Text Authentication", href: "/solutions/text-authentication" },
            ],
          },
          {
            title: "Technology",
            links: [
              { name: "How It Works", href: "/technology/how-it-works" },
              { name: "AI Models", href: "/technology/ai-models" },
              { name: "Research", href: "/technology/research" },
              { name: "Security", href: "#" },
            ],
          },
          {
            title: "Resources",
            links: [
              { name: "Blog", href: "/resources/blog" },
              { name: "Case Studies", href: "/resources/case-studies" },
              { name: "News", href: "/resources/news" },
              { name: "Documentation", href: "#" },
            ],
          },
          {
            title: "Company",
            links: [
              { name: "About Us", href: "#" },
              { name: "Careers", href: "#" },
              { name: "Contact", href: "/contact" },
              { name: "Partners", href: "#" },
            ],
          },
        ]}
        socialLinks={[
          { icon: <FaTwitter className="size-5" />, href: "#", label: "Twitter" },
          { icon: <FaLinkedin className="size-5" />, href: "#", label: "LinkedIn" },
          { icon: <FaGithub className="size-5" />, href: "#", label: "GitHub" },
          { icon: <FaYoutube className="size-5" />, href: "#", label: "YouTube" },
        ]}
        copyright="© 2025 VoiceGuard AI. All rights reserved."
        legalLinks={[
          { name: "Terms of Service", href: "#" },
          { name: "Privacy Policy", href: "#" },
          { name: "Cookie Policy", href: "#" },
        ]}
      />
    </>
  );
}
