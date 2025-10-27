"use client"

import { Book, Menu, Palette, GraduationCap, History, Users, LayoutDashboard, Sparkles, Boxes, Shield } from "lucide-react";
import * as React from "react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import Link from "next/link";

interface MenuItem {
  title: string;
  url: string;
  description?: string;
  icon?: React.ReactElement;
  items?: MenuItem[];
}

interface NavbarProps {
  logo?: {
    url: string;
    src: string;
    alt: string;
    title: string;
  };
  menu?: MenuItem[];
  mobileExtraLinks?: {
    name: string;
    url: string;
  }[];
  auth?: {
    login: {
      text: string;
      url: string;
    };
    signup: {
      text: string;
      url: string;
    };
  };
}

export default function Navbar({
  logo = {
    url: "/",
    src: "https://pub-940ccf6255b54fa799a9b01050e6c227.r2.dev/ruixen-dark.png", // replace with your actual logo path
    alt: "VoiceGuard AI logo",
    title: "VoiceGuard AI",
  },

  menu = [
    { title: "Home", url: "/" },
    {
      title: "Solutions",
      url: "/solutions/audio-detection",
      items: [
        {
          title: "Audio Detection",
          description: "Identify synthetic voices and manipulated audio content with 99.8% accuracy",
          icon: <Sparkles className="size-5 shrink-0" />,
          url: "/solutions/audio-detection",
        },
        {
          title: "Video Analysis",
          description: "Real-time deepfake detection in video streams and recorded content",
          icon: <LayoutDashboard className="size-5 shrink-0" />,
          url: "/solutions/video-analysis",
        },
        {
          title: "Image Verification",
          description: "Detect manipulated images and AI-generated content instantly",
          icon: <Boxes className="size-5 shrink-0" />,
          url: "/solutions/image-verification",
        },
        {
          title: "Text Authentication",
          description: "Identify AI-generated text and maintain content authenticity",
          icon: <Palette className="size-5 shrink-0" />,
          url: "/solutions/text-authentication",
        },
      ],
    },
    {
      title: "Technology",
      url: "/technology/how-it-works",
      items: [
        {
          title: "How It Works",
          description: "Discover the technology behind VoiceGuard AI's deepfake detection",
          icon: <Book className="size-5 shrink-0" />,
          url: "/technology/how-it-works",
        },
        {
          title: "AI Models",
          description: "Learn about our advanced machine learning models and algorithms",
          icon: <GraduationCap className="size-5 shrink-0" />,
          url: "/technology/ai-models",
        },
        {
          title: "Research",
          description: "Explore our latest research and innovations in AI security",
          icon: <History className="size-5 shrink-0" />,
          url: "/technology/research",
        },
      ],
    },
    {
      title: "Resources",
      url: "/resources/blog",
      items: [
        {
          title: "Blog",
          description: "Latest insights, updates, and best practices in AI security",
          icon: <Book className="size-5 shrink-0" />,
          url: "/resources/blog",
        },
        {
          title: "Case Studies",
          description: "Real-world success stories and implementation examples",
          icon: <Users className="size-5 shrink-0" />,
          url: "/resources/case-studies",
        },
        {
          title: "News",
          description: "Stay updated with the latest announcements and industry news",
          icon: <History className="size-5 shrink-0" />,
          url: "/resources/news",
        },
      ],
    },
    {
      title: "Demo",
      url: "/demo",
    },
    {
      title: "Contact",
      url: "/contact",
    },
  ],

  mobileExtraLinks = [
    { name: "Press", url: "#" },
    { name: "Contact", url: "#" },
    { name: "Community", url: "#" },
    { name: "Changelog", url: "#" },
  ],

  auth = {
    login: { text: "Sign in", url: "#" },
    signup: { text: "Get Started", url: "#" },
  },
}: NavbarProps) {
  return (
    <section className="py-4">
      <div className="container">
        {/* Desktop Navbar */}
        <nav className="hidden justify-between lg:flex">
          <div className="flex items-center gap-6">
            <Link href={logo.url} className="flex items-center gap-2">
              <Shield className="w-8 h-8 text-primary" />
              <span className="text-xl font-bold text-foreground">VoiceGuard AI</span>
            </Link>
            <div className="flex items-center">
              <NavigationMenu className="[&_[data-radix-navigation-menu-viewport]]:rounded-3xl">
                <NavigationMenuList className="rounded-3xl">
                  {menu.map((item) => renderMenuItem(item))}
                </NavigationMenuList>
              </NavigationMenu>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Auth Buttons */}
            <Button asChild size="sm">
              <a href={auth.signup.url}>{auth.signup.text}</a>
            </Button>
          </div>
        </nav>

        {/* Mobile Navbar */}
        <div className="block lg:hidden">
          <div className="flex items-center justify-between">
            <a href={logo.url} className="flex items-center gap-2">
              <Shield className="w-8 h-8 text-primary" />
              <span className="text-xl font-bold text-foreground">VoiceGuard AI</span>
            </a>
            <div className="flex items-center gap-2">
              {/* Menu Sheet */}
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <Menu className="size-4" />
                  </Button>
                </SheetTrigger>
                <SheetContent className="overflow-y-auto">
                  <SheetHeader>
                    <SheetTitle>
                      <a href={logo.url} className="flex items-center gap-2">
                        <Shield className="w-8 h-8 text-primary" />
                        <span className="text-xl font-bold text-foreground">VoiceGuard AI</span>
                      </a>
                    </SheetTitle>
                  </SheetHeader>
                  <div className="my-6 flex flex-col gap-6">
                    <Accordion
                      type="single"
                      collapsible
                      className="flex w-full flex-col gap-4"
                    >
                      {menu.map((item) => renderMobileMenuItem(item))}
                    </Accordion>
                    <div className="border-t border-gray-200 dark:border-gray-700 py-4">
                      <div className="grid grid-cols-2 justify-start">
                        {mobileExtraLinks.map((link, idx) => (
                          <a
                            key={idx}
                            className="inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-md px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-accent-foreground"
                            href={link.url}
                          >
                            {link.name}
                          </a>
                        ))}
                      </div>
                    </div>
                    <div className="flex flex-col gap-3">
                      <Button asChild>
                        <a href={auth.signup.url}>{auth.signup.text}</a>
                      </Button>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const renderMenuItem = (item: MenuItem) => {
  if (item.items) {
    return (
      <NavigationMenuItem key={item.title} className="text-muted-foreground !rounded-3xl">
        <NavigationMenuTrigger className="!rounded-3xl">{item.title}</NavigationMenuTrigger>
        <NavigationMenuContent className="!rounded-3xl">
          <ul className="w-80 p-3">
            {item.items.map((subItem) => (
              <li key={subItem.title}>
                <NavigationMenuLink asChild>
                  <a
                    className="flex select-none gap-4 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-muted hover:text-accent-foreground"
                    href={subItem.url}
                  >
                    {subItem.icon}
                    <div>
                      <div className="text-sm font-semibold">
                        {subItem.title}
                      </div>
                      {subItem.description && (
                        <p className="text-sm leading-snug text-muted-foreground">
                          {subItem.description}
                        </p>
                      )}
                    </div>
                  </a>
                </NavigationMenuLink>
              </li>
            ))}
          </ul>
        </NavigationMenuContent>
      </NavigationMenuItem>
    );
  }

  return (
    <a
      key={item.title}
      className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-accent-foreground"
      href={item.url}
    >
      {item.title}
    </a>
  );
};

const renderMobileMenuItem = (item: MenuItem) => {
  if (item.items) {
    return (
      <AccordionItem key={item.title} value={item.title} className="border-b-0">
        <AccordionTrigger className="py-0 font-semibold hover:no-underline">
          {item.title}
        </AccordionTrigger>
        <AccordionContent className="mt-2">
          {item.items.map((subItem) => (
            <Link
              key={subItem.title}
              className="flex select-none gap-4 rounded-md p-3 leading-none outline-none transition-colors hover:bg-muted hover:text-accent-foreground"
              href={subItem.url}
            >
              {subItem.icon}
              <div>
                <div className="text-sm font-semibold">{subItem.title}</div>
                {subItem.description && (
                  <p className="text-sm leading-snug text-muted-foreground">
                    {subItem.description}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </AccordionContent>
      </AccordionItem>
    );
  }

  return (
    <a key={item.title} href={item.url} className="font-semibold">
      {item.title}
    </a>
  );
};
