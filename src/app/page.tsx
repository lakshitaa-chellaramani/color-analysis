"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Palette,
  Camera,
  Sparkles,
  Shirt,
  ShoppingBag,
  Heart,
  TrendingUp,
  Users,
  ArrowRight,
  Star
} from "lucide-react"
import { motion } from "framer-motion"

const features = [
  {
    icon: Camera,
    title: "AI Photo Analysis",
    description: "Upload photos and let AI determine your perfect color season"
  },
  {
    icon: Palette,
    title: "Personal Color Palette",
    description: "Get 60-100 colors customized to enhance your natural beauty"
  },
  {
    icon: Sparkles,
    title: "Virtual Draping",
    description: "Try on colors digitally to see what works best for you"
  },
  {
    icon: Shirt,
    title: "Wardrobe Analysis",
    description: "Rate your existing clothes and get styling suggestions"
  },
  {
    icon: ShoppingBag,
    title: "Smart Shopping",
    description: "Real-time color matching while you shop"
  },
  {
    icon: Heart,
    title: "Makeup Matching",
    description: "Find perfect makeup shades for your coloring"
  }
]

const testimonials = [
  {
    name: "Sarah M.",
    rating: 5,
    text: "This app completely transformed how I shop! I used to buy things I never wore, but now every purchase is perfect for me."
  },
  {
    name: "Emily R.",
    rating: 5,
    text: "The AI analysis was spot-on. I've gotten so many compliments since I started wearing my season's colors!"
  },
  {
    name: "Jessica T.",
    rating: 5,
    text: "The makeup recommendations alone are worth it. Finally found my perfect red lipstick!"
  }
]

const stats = [
  { value: "50K+", label: "Happy Users" },
  { value: "94%", label: "Accuracy Rate" },
  { value: "100+", label: "Colors Per Palette" },
  { value: "4.9", label: "App Rating" }
]

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-pink-50 via-purple-50 to-white py-20 px-4">
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />

        <div className="container mx-auto max-w-6xl relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center space-y-6"
          >
            <div className="inline-block">
              <span className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium animate-fade-in">
                <Sparkles className="h-4 w-4" />
                <span>AI-Powered Color Analysis</span>
              </span>
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight">
              Discover Your
              <span className="block gradient-text">Perfect Color Palette</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Unlock your most flattering colors with AI-powered analysis. Look confident, feel amazing, and never waste money on the wrong colors again.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
              <Link href="/analysis">
                <Button size="xl" className="w-full sm:w-auto group" variant="gradient">
                  Start Your Analysis
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/education">
                <Button size="xl" variant="outline" className="w-full sm:w-auto">
                  Learn More
                </Button>
              </Link>
            </div>
          </motion.div>

          {/* Floating Color Circles */}
          <div className="absolute top-20 left-10 w-20 h-20 rounded-full bg-pink-300 blur-2xl opacity-60 animate-float" />
          <div className="absolute top-40 right-20 w-32 h-32 rounded-full bg-purple-300 blur-2xl opacity-60 animate-float" style={{ animationDelay: "1s" }} />
          <div className="absolute bottom-20 left-1/3 w-24 h-24 rounded-full bg-rose-300 blur-2xl opacity-60 animate-float" style={{ animationDelay: "2s" }} />
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold mb-2">{stat.value}</div>
                <div className="text-sm md:text-base opacity-90">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Everything You Need to Look Your Best
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive tools to discover, understand, and apply your perfect colors
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="h-full hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer border-2 hover:border-primary/50">
                    <CardContent className="p-6 space-y-4">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <h3 className="text-xl font-semibold">{feature.title}</h3>
                      <p className="text-muted-foreground">{feature.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-lg text-muted-foreground">Simple, fast, and accurate</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: "01", title: "Upload Photos", description: "Take 3-5 photos in different lighting conditions" },
              { step: "02", title: "AI Analysis", description: "Our AI analyzes your skin, hair, and eye colors" },
              { step: "03", title: "Get Your Palette", description: "Receive your personalized color recommendations" }
            ].map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="text-6xl font-bold text-primary/10 mb-4">{item.step}</div>
                <h3 className="text-2xl font-semibold mb-3">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
                {index < 2 && (
                  <div className="hidden md:block absolute top-12 -right-8 text-primary">
                    <ArrowRight className="h-8 w-8" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Loved by Thousands
            </h2>
            <p className="text-lg text-muted-foreground">See what our users have to say</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full">
                  <CardContent className="p-6 space-y-4">
                    <div className="flex space-x-1">
                      {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <p className="text-muted-foreground italic">"{testimonial.text}"</p>
                    <p className="font-semibold">{testimonial.name}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-pink-500 via-rose-500 to-purple-500 text-white">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-3xl md:text-5xl font-bold">
              Ready to Transform Your Style?
            </h2>
            <p className="text-lg md:text-xl opacity-90">
              Join thousands of people who've discovered their perfect colors
            </p>
            <Link href="/analysis">
              <Button size="xl" variant="secondary" className="mt-4">
                Start Your Free Analysis
                <Sparkles className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
