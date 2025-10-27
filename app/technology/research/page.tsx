"use client";

import React from 'react';
import { motion } from "framer-motion";
import { History } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Footer7 } from "@/components/footer-7";
import { FaTwitter, FaLinkedin, FaGithub, FaYoutube } from "react-icons/fa";

export default function ResearchPage() {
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
              <History className="w-16 h-16 text-primary" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Research
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Explore our latest research and innovations in AI security
            </p>
          </motion.div>

          <div className="max-w-6xl mx-auto mt-16 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-card border rounded-2xl p-8"
            >
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-lg">
                  <span className="text-2xl font-bold text-primary">01</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-3">Advanced Deepfake Detection in Real-Time Video Streams</h3>
                  <p className="text-muted-foreground mb-4">
                    Published: January 2025 | IEEE Conference on Computer Vision
                  </p>
                  <p className="text-muted-foreground mb-4">
                    Our research introduces a novel architecture for detecting deepfakes in live video streams with minimal latency. The system achieves 99.8% accuracy while processing 60fps in real-time.
                  </p>
                  <Link href="#" className="text-primary hover:underline">
                    Read Full Paper →
                  </Link>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="bg-card border rounded-2xl p-8"
            >
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-lg">
                  <span className="text-2xl font-bold text-primary">02</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-3">Synthetic Voice Detection Using Multi-Modal Analysis</h3>
                  <p className="text-muted-foreground mb-4">
                    Published: December 2024 | International Conference on Audio Processing
                  </p>
                  <p className="text-muted-foreground mb-4">
                    This paper presents a breakthrough in voice cloning detection, combining acoustic analysis with linguistic patterns to identify AI-generated speech with unprecedented accuracy.
                  </p>
                  <Link href="#" className="text-primary hover:underline">
                    Read Full Paper →
                  </Link>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="bg-card border rounded-2xl p-8"
            >
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-lg">
                  <span className="text-2xl font-bold text-primary">03</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-3">Detecting AI-Generated Images: A Comprehensive Study</h3>
                  <p className="text-muted-foreground mb-4">
                    Published: November 2024 | Journal of Machine Learning Research
                  </p>
                  <p className="text-muted-foreground mb-4">
                    An extensive analysis of modern image generation models and their detectable signatures. We propose new methods for identifying content from DALL-E, Midjourney, and Stable Diffusion.
                  </p>
                  <Link href="#" className="text-primary hover:underline">
                    Read Full Paper →
                  </Link>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="bg-card border rounded-2xl p-8"
            >
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-lg">
                  <span className="text-2xl font-bold text-primary">04</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-3">Adversarial Robustness in Deepfake Detection Systems</h3>
                  <p className="text-muted-foreground mb-4">
                    Published: October 2024 | ACM Conference on Security
                  </p>
                  <p className="text-muted-foreground mb-4">
                    This research explores defense mechanisms against adversarial attacks on deepfake detectors, ensuring system reliability even when faced with sophisticated evasion techniques.
                  </p>
                  <Link href="#" className="text-primary hover:underline">
                    Read Full Paper →
                  </Link>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-center pt-8"
            >
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/demo" className={buttonVariants({ size: "lg" })}>
                  Try Demo
                </Link>
                <Link href="/contact" className={buttonVariants({ variant: "outline", size: "lg" })}>
                  Contact Research Team
                </Link>
              </div>
            </motion.div>
          </div>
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
