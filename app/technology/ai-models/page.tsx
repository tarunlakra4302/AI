"use client";

import React from 'react';
import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Footer7 } from "@/components/footer-7";
import { FaTwitter, FaLinkedin, FaGithub, FaYoutube } from "react-icons/fa";

export default function AIModelsPage() {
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
              <GraduationCap className="w-16 h-16 text-primary" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              AI Models
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Learn about our advanced machine learning models and algorithms
            </p>
          </motion.div>

          <div className="max-w-6xl mx-auto mt-16 space-y-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-card border rounded-2xl p-8"
            >
              <h2 className="text-3xl font-bold mb-6">Multi-Modal Detection Architecture</h2>
              <p className="text-muted-foreground mb-6">
                Our proprietary AI architecture combines multiple specialized neural networks, each trained on specific types of deepfake detection. This ensemble approach ensures maximum accuracy across all media types.
              </p>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="p-6 bg-background rounded-xl border">
                  <h3 className="font-bold text-lg mb-3">Audio Models</h3>
                  <p className="text-sm text-muted-foreground">
                    Convolutional Neural Networks (CNNs) and Recurrent Neural Networks (RNNs) trained on millions of voice samples to detect synthetic speech patterns.
                  </p>
                </div>
                <div className="p-6 bg-background rounded-xl border">
                  <h3 className="font-bold text-lg mb-3">Video Models</h3>
                  <p className="text-sm text-muted-foreground">
                    Temporal CNNs and 3D ConvNets that analyze facial movements, lighting inconsistencies, and temporal artifacts across video frames.
                  </p>
                </div>
                <div className="p-6 bg-background rounded-xl border">
                  <h3 className="font-bold text-lg mb-3">Image Models</h3>
                  <p className="text-sm text-muted-foreground">
                    Vision Transformers and GANs-based detectors that identify pixel-level anomalies and AI-generation signatures in images.
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="bg-card border rounded-2xl p-8"
            >
              <h2 className="text-3xl font-bold mb-6">Continuous Learning System</h2>
              <p className="text-muted-foreground mb-6">
                Our models are continuously updated with new deepfake techniques and generation methods. We employ active learning and adversarial training to stay ahead of emerging threats.
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="border-l-4 border-primary pl-4">
                  <h3 className="font-bold text-lg mb-2">99.8% Accuracy</h3>
                  <p className="text-muted-foreground">
                    Validated across industry-standard benchmarks and real-world datasets with consistent high-performance metrics.
                  </p>
                </div>
                <div className="border-l-4 border-primary pl-4">
                  <h3 className="font-bold text-lg mb-2">Low Latency</h3>
                  <p className="text-muted-foreground">
                    Optimized inference pipelines deliver results in milliseconds, suitable for real-time applications and live streaming.
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-center"
            >
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/demo" className={buttonVariants({ size: "lg" })}>
                  Try Demo
                </Link>
                <Link href="/technology/research" className={buttonVariants({ variant: "outline", size: "lg" })}>
                  View Research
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
