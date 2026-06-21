"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  CheckCircle2,
  ArrowRight,
  Layout,
  Zap,
  Shield,
  Globe,
  Menu,
  X,
  CheckSquare
} from 'lucide-react';

export default function LandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background flex flex-col font-sans selection:bg-primary/30">
      {/* Navigation */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="bg-primary/10 p-2 rounded-xl">
                <CheckSquare className="h-6 w-6 text-primary" />
              </div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
                Henceforth
              </span>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              <Link href="#features" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Features</Link>
              <Link href="#testimonials" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Testimonials</Link>
              <Link href="#pricing" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Pricing</Link>
            </nav>

            <div className="hidden md:flex items-center gap-4">
              <Link href="/auth/login">
                <Button variant="ghost" className="font-medium">Log in</Button>
              </Link>
              <Link href="/auth/signup">
                <Button className="font-medium rounded-full px-6">
                  Get Started
                </Button>
              </Link>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden p-2 text-foreground cursor-pointer"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <div className="md:hidden border-b border-border bg-background px-4 py-4 space-y-4">
          <div className="flex flex-col space-y-3">
            <Link href="#features" className="text-sm font-medium text-muted-foreground">Features</Link>
            <Link href="#testimonials" className="text-sm font-medium text-muted-foreground">Testimonials</Link>
            <Link href="#pricing" className="text-sm font-medium text-muted-foreground">Pricing</Link>
          </div>
          <div className="flex flex-col space-y-2 pt-4 border-t border-border">
            <Link href="/auth/login" className="w-full">
              <Button variant="outline" className="w-full justify-center">Log in</Button>
            </Link>
            <Link href="/auth/signup" className="w-full">
              <Button className="w-full justify-center">Get Started</Button>
            </Link>
          </div>
        </div>
      )}

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative pt-24 pb-32 lg:pt-36 lg:pb-40 overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-background to-background"></div>
          <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3">
            <div className="w-96 h-96 bg-primary/20 rounded-full blur-3xl opacity-50"></div>
          </div>
          <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3">
            <div className="w-96 h-96 bg-secondary/20 rounded-full blur-3xl opacity-50"></div>
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-sm text-primary mb-8 animate-fade-in">
              <span className="flex h-2 w-2 rounded-full bg-primary mr-2 animate-pulse"></span>
              Introducing Henceforth Task Management 2.0
            </div>

            <h1 className="max-w-4xl mx-auto text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-8">
              Manage your daily tasks with <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-500">beautiful precision</span>
            </h1>

            <p className="max-w-2xl mx-auto text-xl text-muted-foreground mb-10 leading-relaxed">
              The intuitive task management platform designed for modern teams. Streamline your workflow, collaborate seamlessly, and achieve your goals faster.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/auth/signup">
                <Button size="lg" className="rounded-full h-14 px-8 text-base shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all group">
                  Start for free
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="#demo">
                <Button size="lg" variant="outline" className="rounded-full h-14 px-8 text-base border-border hover:bg-muted/50 transition-all">
                  Book a demo
                </Button>
              </Link>
            </div>

            <div className="mt-10 text-sm text-muted-foreground">
              No credit card required. 14-day free trial.
            </div>
          </div>
        </section>

        {/* Feature Dashboard Preview */}
        <section className="pb-24 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto">
            <div className="relative rounded-2xl md:rounded-3xl border border-border/50 bg-background/50 shadow-2xl overflow-hidden backdrop-blur-sm transform transition-all hover:scale-[1.01] duration-500">
              <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent opacity-50"></div>

              {/* Browser Header Mock */}
              <div className="border-b border-border/50 bg-muted/30 px-4 py-3 flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                </div>
              </div>

              <div className="p-4 md:p-8 grid grid-cols-1 md:grid-cols-4 gap-6">
                {/* Sidebar Mock */}
                <div className="hidden md:flex flex-col gap-4 border-r border-border/50 pr-6">
                  <div className="h-8 w-3/4 bg-muted rounded-md mb-4"></div>
                  <div className="h-6 w-full bg-primary/10 rounded-md"></div>
                  <div className="h-6 w-5/6 bg-muted/50 rounded-md"></div>
                  <div className="h-6 w-4/6 bg-muted/50 rounded-md"></div>
                </div>

                {/* Main Content Mock */}
                <div className="md:col-span-3 flex flex-col gap-6">
                  <div className="flex justify-between items-center">
                    <div className="h-8 w-48 bg-muted rounded-md"></div>
                    <div className="h-8 w-24 bg-primary/20 rounded-full"></div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="h-24 rounded-xl border border-border/50 bg-card p-4 flex flex-col justify-between">
                        <div className="h-4 w-1/2 bg-muted rounded"></div>
                        <div className="h-6 w-1/4 bg-foreground/20 rounded"></div>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-3 mt-4">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="h-16 rounded-lg border border-border/40 bg-card/50 flex items-center px-4 gap-4">
                        <div className="w-5 h-5 rounded-full border border-muted-foreground/30"></div>
                        <div className="flex-1 space-y-2">
                          <div className="h-3 w-1/3 bg-foreground/40 rounded"></div>
                          <div className="h-2 w-1/4 bg-muted rounded"></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section id="features" className="py-24 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything you need to stay organized</h2>
              <p className="text-lg text-muted-foreground">
                Powerful features designed to help your team collaborate effectively and hit deadlines without the stress.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  icon: <Layout className="h-6 w-6 text-primary" />,
                  title: "Intuitive Boards",
                  description: "Visualize your workflow with customizable Kanban boards that adapt to your team's unique process."
                },
                {
                  icon: <Zap className="h-6 w-6 text-primary" />,
                  title: "Lightning Fast",
                  description: "Navigate through tasks, projects, and updates with blazing fast performance built on modern tech."
                },
                {
                  icon: <Shield className="h-6 w-6 text-primary" />,
                  title: "Enterprise Security",
                  description: "Bank-grade encryption ensures your sensitive project data remains secure and private."
                },
                {
                  icon: <Globe className="h-6 w-6 text-primary" />,
                  title: "Work Anywhere",
                  description: "Access your tasks from any device with our fully responsive web and mobile applications."
                },
                {
                  icon: <CheckCircle2 className="h-6 w-6 text-primary" />,
                  title: "Automated Workflows",
                  description: "Set up rules to automate repetitive tasks and let your team focus on what matters most."
                },
                {
                  icon: <Layout className="h-6 w-6 text-primary" />,
                  title: "Rich Integrations",
                  description: "Connect with the tools you already use like Slack, GitHub, Google Drive, and more."
                }
              ].map((feature, index) => (
                <div key={index} className="bg-background border border-border/50 rounded-2xl p-6 hover:shadow-lg transition-all duration-300 hover:border-primary/20">
                  <div className="bg-primary/10 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-primary/5"></div>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="bg-card border border-border/50 rounded-3xl p-8 md:p-16 text-center max-w-5xl mx-auto shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3"></div>

              <h2 className="text-3xl md:text-5xl font-bold mb-6 relative z-10">Ready to transform your workflow?</h2>
              <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto relative z-10">
                Join thousands of teams who use Henceforth to get more done in less time.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
                <Link href="/auth/signup">
                  <Button size="lg" className="rounded-full h-14 px-8 text-base shadow-lg shadow-primary/25 cursor-pointer">
                    Get Started Now
                  </Button>
                </Link>
                <Link href="/auth/login">
                  <Button size="lg" variant="outline" className="rounded-full h-14 px-8 text-base bg-background hover:bg-muted cursor-pointer">
                    Log in to existing account
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-background py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <CheckSquare className="h-6 w-6 text-primary" />
                <span className="text-xl font-bold">Henceforth</span>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Making task management beautiful, intuitive, and efficient for modern teams.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#features" className="hover:text-primary transition-colors">Features</Link></li>
                <li><Link href="#pricing" className="hover:text-primary transition-colors">Pricing</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Integrations</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Changelog</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-primary transition-colors">About Us</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Careers</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Blog</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Contact</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link></li>
                <li><Link href="#" className="hover:text-primary transition-colors">Cookie Policy</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border/50 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Henceforth Inc. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
