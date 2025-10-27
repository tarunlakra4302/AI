"use client";

import React from 'react';
import { motion } from "framer-motion";
import { History } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Footer7 } from "@/components/footer-7";
import { FaTwitter, FaLinkedin, FaGithub, FaYoutube } from "react-icons/fa";

export default function NewsPage() {
  const newsItems = [
    {
      title: "VoiceGuard AI Raises $50M Series B to Expand Deepfake Detection",
      date: "January 18, 2025",
      category: "Company News",
      excerpt: "Leading venture capital firms back VoiceGuard AI's mission to protect digital authenticity with significant Series B investment.",
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=600&fit=crop"
    },
    {
      title: "New Partnership with Major Social Media Platform Announced",
      date: "January 12, 2025",
      category: "Partnerships",
      excerpt: "VoiceGuard AI partners with leading social network to combat misinformation and detect manipulated media at scale.",
      image: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=800&h=600&fit=crop"
    },
    {
      title: "VoiceGuard AI Achieves SOC 2 Type II Certification",
      date: "January 8, 2025",
      category: "Security",
      excerpt: "Company demonstrates commitment to enterprise security and compliance with latest certification milestone.",
      image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&h=600&fit=crop"
    },
    {
      title: "Deepfake Detection Accuracy Reaches New Industry Benchmark",
      date: "December 30, 2024",
      category: "Product",
      excerpt: "Latest AI models achieve 99.9% accuracy in independent testing, setting new standard for the industry.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop"
    },
    {
      title: "VoiceGuard AI Named to TIME's 100 Most Influential Companies",
      date: "December 22, 2024",
      category: "Awards",
      excerpt: "Recognition highlights company's impact on digital security and fight against synthetic media threats.",
      image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800&h=600&fit=crop"
    },
    {
      title: "Global Expansion: New Offices in London and Singapore",
      date: "December 15, 2024",
      category: "Company News",
      excerpt: "Company opens international offices to better serve growing global customer base and expand AI security solutions worldwide.",
      image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&h=600&fit=crop"
    },
    {
      title: "VoiceGuard AI Publishes Open-Source Deepfake Dataset",
      date: "December 10, 2024",
      category: "Research",
      excerpt: "Company contributes to research community with comprehensive dataset of deepfake examples for academic use.",
      image: "https://images.unsplash.com/photo-1456324504439-367cee3b3c32?w=800&h=600&fit=crop"
    },
    {
      title: "CEO Keynote at AI Security Summit 2024",
      date: "December 5, 2024",
      category: "Events",
      excerpt: "Aniket Chikse shares insights on the future of AI security and deepfake detection at major industry conference.",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=600&fit=crop"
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
              <History className="w-16 h-16 text-primary" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              News
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Stay updated with the latest announcements and industry news
            </p>
          </motion.div>

          {/* Featured News */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-6xl mx-auto mb-12"
          >
            <div className="bg-card border rounded-2xl overflow-hidden">
              <div className="grid md:grid-cols-2">
                <div className="relative h-64 md:h-auto">
                  <img
                    src={newsItems[0].image}
                    alt={newsItems[0].title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-8 flex flex-col justify-center">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                      Featured
                    </span>
                    <span className="text-xs font-semibold text-muted-foreground">
                      {newsItems[0].category}
                    </span>
                  </div>
                  <h2 className="text-3xl font-bold mb-4">{newsItems[0].title}</h2>
                  <p className="text-muted-foreground mb-4">{newsItems[0].excerpt}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">{newsItems[0].date}</span>
                    <Link href="#" className="text-primary hover:underline font-medium">
                      Read More →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* News Grid */}
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {newsItems.slice(1).map((news, index) => (
              <motion.article
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: (index + 1) * 0.1 }}
                className="bg-card border rounded-2xl overflow-hidden hover:shadow-xl transition-shadow"
              >
                <img
                  src={news.image}
                  alt={news.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                      {news.category}
                    </span>
                    <span className="text-xs text-muted-foreground">{news.date}</span>
                  </div>
                  <h3 className="text-lg font-bold mb-3 line-clamp-2">
                    {news.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                    {news.excerpt}
                  </p>
                  <Link href="#" className="text-primary hover:underline text-sm font-medium">
                    Read More →
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="text-center mt-12"
          >
            <Link href="#" className={buttonVariants({ variant: "outline", size: "lg" })}>
              View All News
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
