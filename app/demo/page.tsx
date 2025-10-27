"use client";

import React, { useState } from 'react';
import { motion } from "framer-motion";
import { Upload, Play, FileAudio, FileVideo, FileImage, FileText } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Footer7 } from "@/components/footer-7";
import { FaTwitter, FaLinkedin, FaGithub, FaYoutube } from "react-icons/fa";

export default function DemoPage() {
  const [selectedType, setSelectedType] = useState<'audio' | 'video' | 'image' | 'text'>('audio');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState<{
    authenticity: number;
    confidence: number;
    processingTime: number;
  } | null>(null);

  const detectionTypes = [
    { id: 'audio', name: 'Audio', icon: FileAudio },
    { id: 'video', name: 'Video', icon: FileVideo },
    { id: 'image', name: 'Image', icon: FileImage },
    { id: 'text', name: 'Text', icon: FileText },
  ];

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setResults(null);
    }
  };

  const handleAnalyze = async () => {
    if (!selectedFile) return;

    setIsAnalyzing(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Simulate results
    setResults({
      authenticity: Math.floor(Math.random() * 30) + 70, // 70-100%
      confidence: Math.floor(Math.random() * 15) + 85, // 85-100%
      processingTime: Math.random() * 2 + 0.5, // 0.5-2.5s
    });

    setIsAnalyzing(false);
  };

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
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Try VoiceGuard AI Demo
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Test our deepfake detection technology with your own content
            </p>
          </motion.div>

          <div className="max-w-5xl mx-auto mt-16">
            {/* Detection Type Selector */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mb-12"
            >
              <h2 className="text-2xl font-bold text-center mb-6">Select Detection Type</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {detectionTypes.map((type) => {
                  const Icon = type.icon;
                  return (
                    <button
                      key={type.id}
                      onClick={() => setSelectedType(type.id as any)}
                      className={`p-6 rounded-xl border-2 transition-all ${
                        selectedType === type.id
                          ? 'border-primary bg-primary/10'
                          : 'border-border hover:border-primary/50'
                      }`}
                    >
                      <Icon className={`w-8 h-8 mx-auto mb-3 ${
                        selectedType === type.id ? 'text-primary' : 'text-muted-foreground'
                      }`} />
                      <p className={`font-semibold ${
                        selectedType === type.id ? 'text-primary' : 'text-foreground'
                      }`}>
                        {type.name}
                      </p>
                    </button>
                  );
                })}
              </div>
            </motion.div>

            {/* Upload Area */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="bg-card border-2 border-dashed border-border rounded-2xl p-12"
            >
              <div className="text-center">
                <Upload className="w-16 h-16 mx-auto mb-6 text-muted-foreground" />
                <h3 className="text-2xl font-bold mb-4">Upload Your Content</h3>
                <p className="text-muted-foreground mb-6">
                  {selectedFile ? `Selected: ${selectedFile.name}` : `Drag and drop your ${selectedType} file here, or click to browse`}
                </p>
                <input
                  type="file"
                  id="file-upload"
                  className="hidden"
                  accept={
                    selectedType === 'audio' ? 'audio/*' :
                    selectedType === 'video' ? 'video/*' :
                    selectedType === 'image' ? 'image/*' :
                    '.txt,.pdf,.docx'
                  }
                  onChange={handleFileChange}
                />
                <label htmlFor="file-upload">
                  <button
                    className={buttonVariants({ size: "lg" })}
                    onClick={() => document.getElementById('file-upload')?.click()}
                    type="button"
                  >
                    {selectedFile ? 'Change File' : 'Choose File'}
                  </button>
                </label>
                {selectedFile && (
                  <button
                    onClick={handleAnalyze}
                    disabled={isAnalyzing}
                    className={buttonVariants({ size: "lg", className: "ml-4" })}
                  >
                    {isAnalyzing ? 'Analyzing...' : 'Analyze'}
                  </button>
                )}
                <p className="text-sm text-muted-foreground mt-4">
                  Supported formats: {
                    selectedType === 'audio' ? 'MP3, WAV, AAC' :
                    selectedType === 'video' ? 'MP4, MOV, AVI' :
                    selectedType === 'image' ? 'JPG, PNG, WebP' :
                    'TXT, PDF, DOCX'
                  }
                </p>
              </div>
            </motion.div>

            {/* Demo Results */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-12 bg-card border rounded-2xl p-8"
            >
              <h3 className="text-2xl font-bold mb-6">Analysis Results</h3>
              <div className="space-y-6">
                <div className="flex items-center justify-between p-4 bg-background rounded-lg">
                  <span className="font-medium">Authenticity Score</span>
                  <span className={`text-2xl font-bold ${results ? (results.authenticity >= 90 ? 'text-green-500' : results.authenticity >= 70 ? 'text-yellow-500' : 'text-red-500') : 'text-primary'}`}>
                    {results ? `${results.authenticity}%` : '--'}
                  </span>
                </div>
                <div className="flex items-center justify-between p-4 bg-background rounded-lg">
                  <span className="font-medium">Detection Confidence</span>
                  <span className="text-2xl font-bold text-primary">
                    {results ? `${results.confidence}%` : '--'}
                  </span>
                </div>
                <div className="flex items-center justify-between p-4 bg-background rounded-lg">
                  <span className="font-medium">Processing Time</span>
                  <span className="text-2xl font-bold text-primary">
                    {results ? `${results.processingTime.toFixed(2)}s` : '--'}
                  </span>
                </div>
              </div>
              {!results && !isAnalyzing && (
                <div className="mt-6 p-4 bg-muted/50 rounded-lg">
                  <p className="text-center text-muted-foreground">
                    Upload a file and click Analyze to see detailed results
                  </p>
                </div>
              )}
              {isAnalyzing && (
                <div className="mt-6 p-4 bg-primary/10 rounded-lg">
                  <p className="text-center text-primary font-medium">
                    Analyzing content... Please wait.
                  </p>
                </div>
              )}
              {results && (
                <div className="mt-6 p-4 bg-primary/10 rounded-lg">
                  <p className="text-center font-medium">
                    {results.authenticity >= 90 ? '✓ Content appears authentic' :
                     results.authenticity >= 70 ? '⚠ Suspicious patterns detected' :
                     '⚠ High likelihood of manipulation detected'}
                  </p>
                </div>
              )}
            </motion.div>

            {/* CTA Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="mt-12 text-center bg-card border rounded-2xl p-8"
            >
              <h3 className="text-2xl font-bold mb-4">Need Enterprise-Grade Detection?</h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Get access to our full API, batch processing, real-time monitoring, and dedicated support for your organization.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className={buttonVariants({ size: "lg" })}>
                  Contact Sales
                </Link>
                <Link href="/technology/how-it-works" className={buttonVariants({ variant: "outline", size: "lg" })}>
                  Learn How It Works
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
