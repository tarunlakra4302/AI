"use client";

import React from 'react';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Footer7 } from "@/components/footer-7";
import { FaTwitter, FaLinkedin, FaGithub, FaYoutube } from "react-icons/fa";

export default function BlogPage() {
  const featuredPost = {
    title: "The Rise of Deepfakes in 2025: What You Need to Know",
    excerpt: "Explore the latest trends in deepfake technology and how organizations can protect themselves from sophisticated AI-generated synthetic media attacks. Learn about the emerging threats and defense strategies.",
    category: "Industry Insights",
    author: "Dr. Sarah Chen",
    authorImage: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=1200&h=600&fit=crop",
    date: "January 15, 2025"
  };

  const posts = [
    {
      title: "How AI Detection Works: A Technical Deep Dive",
      excerpt: "Understanding the neural networks and algorithms that power our deepfake detection technology and how they identify synthetic content.",
      category: "Technology",
      author: "Michael Rodriguez",
      authorImage: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
      date: "January 10, 2025"
    },
    {
      title: "Protecting Your Business from Voice Cloning Attacks",
      excerpt: "Real-world strategies for safeguarding your organization against AI-powered voice fraud and synthetic speech generation.",
      category: "Security",
      author: "Emma Williams",
      authorImage: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
      image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800&h=600&fit=crop",
      date: "January 5, 2025"
    },
    {
      title: "Case Study: Fortune 500 Companies Use VoiceGuard AI",
      excerpt: "Learn how leading enterprises implement deepfake detection in their security workflows to protect against synthetic media.",
      category: "Case Studies",
      author: "James Thompson",
      authorImage: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=600&fit=crop",
      date: "December 28, 2024"
    },
    {
      title: "The Future of Digital Authentication",
      excerpt: "Predictions and insights on the evolving landscape of content verification and AI security in the coming years.",
      category: "Future Tech",
      author: "Dr. Lisa Park",
      authorImage: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop",
      image: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=800&h=600&fit=crop",
      date: "December 20, 2024"
    }
  ];

  return (
    <>
      <div className="w-full py-20 lg:py-40">
        <div className="container mx-auto flex flex-col gap-14">
          <div className="flex w-full flex-col sm:flex-row sm:justify-between sm:items-center gap-8">
            <h4 className="text-3xl md:text-5xl tracking-tighter max-w-xl font-regular">
              Latest Articles
            </h4>
            <p className="text-muted-foreground max-w-md">
              Insights, updates, and best practices in AI security and deepfake detection
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Featured Article */}
            <div className="flex flex-col gap-4 hover:opacity-75 cursor-pointer md:col-span-2">
              <div className="bg-muted rounded-md aspect-video overflow-hidden">
                <img
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-row gap-4 items-center">
                <Badge>{featuredPost.category}</Badge>
                <p className="flex flex-row gap-2 text-sm items-center">
                  <span className="text-muted-foreground">By</span>
                  <Avatar className="h-6 w-6">
                    <AvatarImage src={featuredPost.authorImage} />
                    <AvatarFallback>{featuredPost.author.substring(0, 2).toUpperCase()}</AvatarFallback>
                  </Avatar>
                  <span>{featuredPost.author}</span>
                  <span className="text-muted-foreground">•</span>
                  <span className="text-muted-foreground">{featuredPost.date}</span>
                </p>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="max-w-3xl text-4xl tracking-tight font-bold">
                  {featuredPost.title}
                </h3>
                <p className="max-w-3xl text-muted-foreground text-base">
                  {featuredPost.excerpt}
                </p>
              </div>
            </div>

            {/* Regular Articles */}
            {posts.map((post, index) => (
              <div key={index} className="flex flex-col gap-4 hover:opacity-75 cursor-pointer">
                <div className="bg-muted rounded-md aspect-video overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex flex-row gap-4 items-center">
                  <Badge>{post.category}</Badge>
                  <p className="flex flex-row gap-2 text-sm items-center">
                    <span className="text-muted-foreground">By</span>
                    <Avatar className="h-6 w-6">
                      <AvatarImage src={post.authorImage} />
                      <AvatarFallback>{post.author.substring(0, 2).toUpperCase()}</AvatarFallback>
                    </Avatar>
                    <span>{post.author}</span>
                  </p>
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="max-w-3xl text-2xl tracking-tight font-bold">
                    {post.title}
                  </h3>
                  <p className="max-w-3xl text-muted-foreground text-base">
                    {post.excerpt}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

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
