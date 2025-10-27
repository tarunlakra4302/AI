"use client";
import React from 'react';
import { GoogleGeminiEffect } from "@/components/ui/google-gemini-effect";
import { VideoScrollHero } from "@/components/video-scroll-hero";
import { DynamicFrameLayout } from "@/components/ui/dynamic-frame-layout";
import { Component as ParallaxScrollFeatureSection } from "@/components/parallax-scroll-feature-section";
import { Testimonial } from "@/components/ui/testimonial";
import { Hero } from "@/components/hero";
import { Footer7 } from "@/components/footer-7";
import { useScroll, useTransform } from "framer-motion";
import { FaTwitter, FaLinkedin, FaGithub, FaYoutube } from "react-icons/fa";

const Page = () => {
  const ref = React.useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const pathLengthFirst = useTransform(scrollYProgress, [0, 0.6], [0.2, 1.2]);
  const pathLengthSecond = useTransform(scrollYProgress, [0, 0.6], [0.15, 1.2]);
  const pathLengthThird = useTransform(scrollYProgress, [0, 0.6], [0.1, 1.2]);
  const pathLengthFourth = useTransform(scrollYProgress, [0, 0.6], [0.05, 1.2]);
  const pathLengthFifth = useTransform(scrollYProgress, [0, 0.6], [0, 1.2]);

  return (
    <>
      <div
        className="h-[200vh] bg-white w-full rounded-md relative pt-40 overflow-clip"
        ref={ref}
      >
        <GoogleGeminiEffect
          pathLengths={[
            pathLengthFirst,
            pathLengthSecond,
            pathLengthThird,
            pathLengthFourth,
            pathLengthFifth,
          ]}
          title="VoiceGuard AI"
          description="Advanced deepfake detection for audio, video, and images. Secure your content with enterprise-grade AI protection. Try Demo"
        />
      </div>

      {/* Comprehensive Protection Section */}
      <VideoScrollHero
        title="Comprehensive Protection"
        description="Discover our complete security solutions"
        /* Add any mock image in background */
        videoSrc="https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=1920&h=1080&fit=crop"
        useImage={true}
      />

      {/* Detail Cards Section */}
      <section className="w-full h-screen bg-background py-20 relative">
        <div className="absolute inset-0 opacity-5">
          <img
            src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1920&h=1080&fit=crop"
            alt="Background"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container mb-12 relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-foreground mb-4">
            Comprehensive Detection Suite
          </h2>
          <p className="text-center text-muted-foreground text-lg max-w-2xl mx-auto">
            Powered by advanced AI to protect your digital assets
          </p>
        </div>
        <div className="h-[70vh] relative z-10">
          <DynamicFrameLayout
            frames={[
              {
                id: 1,
                title: "Audio Detection",
                description: "Identify synthetic voices and manipulated audio content with 99.8% accuracy.",
                video: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800&h=800&fit=crop",
                defaultPos: { x: 0, y: 0, w: 4, h: 4 },
                corner: "https://assets.aceternity.com/corner.png",
                edgeHorizontal: "https://assets.aceternity.com/edge-horizontal.png",
                edgeVertical: "https://assets.aceternity.com/edge-vertical.png",
                mediaSize: 1,
                borderThickness: 2,
                borderSize: 95,
                isHovered: false,
              },
              {
                id: 2,
                title: "Video Analysis",
                description: "Real-time deepfake detection in video streams and recorded content.",
                video: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&h=800&fit=crop",
                defaultPos: { x: 4, y: 0, w: 4, h: 4 },
                corner: "https://assets.aceternity.com/corner.png",
                edgeHorizontal: "https://assets.aceternity.com/edge-horizontal.png",
                edgeVertical: "https://assets.aceternity.com/edge-vertical.png",
                mediaSize: 1,
                borderThickness: 2,
                borderSize: 95,
                isHovered: false,
              },
              {
                id: 3,
                title: "Image Verification",
                description: "Detect manipulated images and AI-generated content instantly.",
                video: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=800&fit=crop",
                defaultPos: { x: 8, y: 0, w: 4, h: 4 },
                corner: "https://assets.aceternity.com/corner.png",
                edgeHorizontal: "https://assets.aceternity.com/edge-horizontal.png",
                edgeVertical: "https://assets.aceternity.com/edge-vertical.png",
                mediaSize: 1,
                borderThickness: 2,
                borderSize: 95,
                isHovered: false,
              },
              {
                id: 4,
                title: "Text Authentication",
                description: "Identify AI-generated text and maintain content authenticity.",
                video: "https://images.unsplash.com/photo-1456324504439-367cee3b3c32?w=800&h=800&fit=crop",
                defaultPos: { x: 0, y: 4, w: 4, h: 4 },
                corner: "https://assets.aceternity.com/corner.png",
                edgeHorizontal: "https://assets.aceternity.com/edge-horizontal.png",
                edgeVertical: "https://assets.aceternity.com/edge-vertical.png",
                mediaSize: 1,
                borderThickness: 2,
                borderSize: 95,
                isHovered: false,
              },
              {
                id: 5,
                title: "Enterprise Security",
                description: "Bank-grade encryption and security protocols.",
                video: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=800&fit=crop",
                defaultPos: { x: 4, y: 4, w: 4, h: 4 },
                corner: "https://assets.aceternity.com/corner.png",
                edgeHorizontal: "https://assets.aceternity.com/edge-horizontal.png",
                edgeVertical: "https://assets.aceternity.com/edge-vertical.png",
                mediaSize: 1,
                borderThickness: 2,
                borderSize: 95,
                isHovered: false,
              },
              {
                id: 6,
                title: "Real-Time Processing",
                description: "Instant analysis with low-latency results.",
                video: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=800&fit=crop",
                defaultPos: { x: 8, y: 4, w: 4, h: 4 },
                corner: "https://assets.aceternity.com/corner.png",
                edgeHorizontal: "https://assets.aceternity.com/edge-horizontal.png",
                edgeVertical: "https://assets.aceternity.com/edge-vertical.png",
                mediaSize: 1,
                borderThickness: 2,
                borderSize: 95,
                isHovered: false,
              },
              {
                id: 7,
                title: "Privacy First",
                description: "Data encryption and secure processing.",
                video: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=800&h=800&fit=crop",
                defaultPos: { x: 0, y: 8, w: 4, h: 4 },
                corner: "https://assets.aceternity.com/corner.png",
                edgeHorizontal: "https://assets.aceternity.com/edge-horizontal.png",
                edgeVertical: "https://assets.aceternity.com/edge-vertical.png",
                mediaSize: 1,
                borderThickness: 2,
                borderSize: 95,
                isHovered: false,
              },
              {
                id: 8,
                title: "Detailed Analytics",
                description: "Comprehensive reports and insights.",
                video: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=800&fit=crop",
                defaultPos: { x: 4, y: 8, w: 4, h: 4 },
                corner: "https://assets.aceternity.com/corner.png",
                edgeHorizontal: "https://assets.aceternity.com/edge-horizontal.png",
                edgeVertical: "https://assets.aceternity.com/edge-vertical.png",
                mediaSize: 1,
                borderThickness: 2,
                borderSize: 95,
                isHovered: false,
              },
              {
                id: 9,
                title: "API Integration",
                description: "Seamless integration with your existing workflows and platforms.",
                video: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=800&fit=crop",
                defaultPos: { x: 8, y: 8, w: 4, h: 4 },
                corner: "https://assets.aceternity.com/corner.png",
                edgeHorizontal: "https://assets.aceternity.com/edge-horizontal.png",
                edgeVertical: "https://assets.aceternity.com/edge-vertical.png",
                mediaSize: 1,
                borderThickness: 2,
                borderSize: 95,
                isHovered: false,
              },
            ]}
            className="w-full h-full"
            showFrames={true}
            hoverSize={6}
            gapSize={4}
          />
        </div>
      </section>

      {/* Parallax Feature Section */}
      <ParallaxScrollFeatureSection />

      {/* CEO Section */}
      <section className="bg-background py-20">
        <Testimonial
          quote="Leading VoiceGuardAI's mission to protect digital authenticity through innovative AI solutions."
          authorName="Aniket Chikse"
          authorPosition="Founder & CEO"
          authorImage="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop"
          highlightedText="protect digital authenticity"
        />
      </section>

      {/* Detail Card 22 Section */}
      <section className="bg-background">
        <Hero
          pill={{
            text: "🛡️ Advanced AI Protection",
            variant: "outline",
          }}
          content={{
            title: "Detect Deepfakes",
            titleHighlight: "Before They Spread",
            description: "Join Us in our mission to safeguard digital authenticity. Partner With Us through strategic collaborations that drive innovation. Our Culture is built on innovation & integrity, empowering teams to combat synthetic media threats. Stay informed with Latest News and company updates as we revolutionize deepfake detection.",
            primaryAction: {
              href: "#",
              text: "Start Free Trial",
            },
            secondaryAction: {
              href: "#",
              text: "Watch Demo",
            },
          }}
          preview={
            <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-2xl border border-border">
              <img
                src="https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&h=600&fit=crop"
                alt="AI Detection Dashboard"
                className="w-full h-full object-cover"
              />
            </div>
          }
        />
      </section>

      {/* Footer */}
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
              { name: "Audio Detection", href: "#" },
              { name: "Video Analysis", href: "#" },
              { name: "Image Verification", href: "#" },
              { name: "Text Authentication", href: "#" },
            ],
          },
          {
            title: "Technology",
            links: [
              { name: "How It Works", href: "#" },
              { name: "AI Models", href: "#" },
              { name: "Research", href: "#" },
              { name: "Security", href: "#" },
            ],
          },
          {
            title: "Resources",
            links: [
              { name: "Blog", href: "#" },
              { name: "Case Studies", href: "#" },
              { name: "News", href: "#" },
              { name: "Documentation", href: "#" },
            ],
          },
          {
            title: "Company",
            links: [
              { name: "About Us", href: "#" },
              { name: "Careers", href: "#" },
              { name: "Contact", href: "#" },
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

export default Page;