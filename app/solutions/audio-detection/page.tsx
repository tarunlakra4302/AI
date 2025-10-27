"use client";

import React from 'react';
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Footer7 } from "@/components/footer-7";
import { FaTwitter, FaLinkedin, FaGithub, FaYoutube } from "react-icons/fa";

export default function AudioDetectionPage() {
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
              <Sparkles className="w-16 h-16 text-primary" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Audio Detection
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Identify synthetic voices and manipulated audio content with 99.8% accuracy
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto mt-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <img
                src="https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800&h=600&fit=crop"
                alt="Audio Detection"
                className="rounded-2xl shadow-2xl"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-6"
            >
              <h2 className="text-3xl font-bold">Advanced Voice Authentication</h2>
              <p className="text-muted-foreground">
                Our cutting-edge audio detection technology uses advanced machine learning algorithms to identify synthetic voices, voice cloning, and audio manipulation with unparalleled accuracy.
              </p>

              <div className="space-y-4">
                <div className="border-l-4 border-primary pl-4">
                  <h3 className="font-bold text-lg mb-2">Real-time Analysis</h3>
                  <p className="text-muted-foreground">
                    Process audio streams in real-time with low latency, perfect for live calls and streaming platforms.
                  </p>
                </div>

                <div className="border-l-4 border-primary pl-4">
                  <h3 className="font-bold text-lg mb-2">Voice Cloning Detection</h3>
                  <p className="text-muted-foreground">
                    Detect sophisticated voice cloning attempts and synthetic voice generation with industry-leading precision.
                  </p>
                </div>

                <div className="border-l-4 border-primary pl-4">
                  <h3 className="font-bold text-lg mb-2">Detailed Reports</h3>
                  <p className="text-muted-foreground">
                    Receive comprehensive analysis reports with confidence scores and detailed breakdowns of detected anomalies.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 pt-6">
                <Link href="/demo" className={buttonVariants({ size: "lg" })}>
                  Try Demo
                </Link>
                <Link href="/contact" className={buttonVariants({ variant: "outline", size: "lg" })}>
                  Contact Sales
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
