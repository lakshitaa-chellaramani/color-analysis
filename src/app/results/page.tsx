"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Palette,
  Sparkles,
  Download,
  Share2,
  ArrowRight,
  Check,
  Info,
  Star,
  TrendingUp
} from "lucide-react"
import { motion } from "framer-motion"
import { mockAnalysisResult, colorPalettes } from "@/lib/mock-data"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"

export default function ResultsPage() {
  const [showDetailsModal, setShowDetailsModal] = useState(false)
  const result = mockAnalysisResult
  const palette = colorPalettes['spring-warm'].slice(0, 8)

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 via-purple-50 to-white py-12 px-4">
      <div className="container mx-auto max-w-6xl space-y-8">
        {/* Success Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-4"
        >
          <div className="mx-auto w-20 h-20 rounded-full bg-green-100 flex items-center justify-center animate-scale-in">
            <Check className="h-10 w-10 text-green-600" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold">
            Your Analysis is Complete!
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We've analyzed your unique features and created your personalized color palette
          </p>
        </motion.div>

        {/* Main Result Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Card className="border-2 border-primary/20 overflow-hidden">
            <div className="h-2 bg-gradient-to-r from-pink-500 via-rose-500 to-purple-500" />
            <CardHeader className="text-center space-y-4 bg-gradient-to-b from-primary/5 to-transparent">
              <div className="space-y-2">
                <Badge variant="secondary" className="text-lg px-4 py-1">
                  Your Color Season
                </Badge>
                <CardTitle className="text-4xl md:text-5xl gradient-text">
                  {result.season}
                </CardTitle>
                <CardDescription className="text-lg">
                  {result.subSeason}
                </CardDescription>
              </div>

              <div className="flex items-center justify-center space-x-2">
                <div className="flex items-center space-x-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${
                        i < Math.floor(result.confidence / 20)
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm font-medium">{result.confidence}% Match</span>
              </div>
            </CardHeader>

            <CardContent className="space-y-6 p-6">
              {/* Key Characteristics */}
              <div className="grid md:grid-cols-3 gap-4">
                <div className="p-4 rounded-lg bg-muted/50 space-y-2">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <span className="text-sm font-medium text-muted-foreground">Undertone</span>
                  </div>
                  <p className="font-semibold text-lg">{result.undertone}</p>
                </div>

                <div className="p-4 rounded-lg bg-muted/50 space-y-2">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <span className="text-sm font-medium text-muted-foreground">Depth</span>
                  </div>
                  <p className="font-semibold text-lg">{result.depth}</p>
                </div>

                <div className="p-4 rounded-lg bg-muted/50 space-y-2">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <span className="text-sm font-medium text-muted-foreground">Clarity</span>
                  </div>
                  <p className="font-semibold text-lg">{result.clarity}</p>
                </div>
              </div>

              {/* Color Preview */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-lg">Your Best Colors</h3>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowDetailsModal(true)}
                  >
                    <Info className="h-4 w-4 mr-2" />
                    Details
                  </Button>
                </div>

                <div className="grid grid-cols-4 md:grid-cols-8 gap-3">
                  {palette.map((color, index) => (
                    <motion.div
                      key={color.id}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.05 }}
                      className="group relative"
                    >
                      <div
                        className="aspect-square rounded-lg shadow-md group-hover:shadow-xl transition-all cursor-pointer group-hover:scale-110"
                        style={{ backgroundColor: color.hex }}
                      />
                      <div className="mt-1 text-center">
                        <p className="text-xs font-medium truncate">{color.name}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="text-center">
                  <Link href="/palette">
                    <Button variant="outline" className="mt-2">
                      <Palette className="mr-2 h-4 w-4" />
                      View Full Palette (60+ colors)
                    </Button>
                  </Link>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid md:grid-cols-2 gap-4 pt-4">
                <Button variant="outline" className="w-full">
                  <Download className="mr-2 h-4 w-4" />
                  Download Report
                </Button>
                <Button variant="outline" className="w-full">
                  <Share2 className="mr-2 h-4 w-4" />
                  Share Results
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Next Steps */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="space-y-4"
        >
          <h2 className="text-2xl font-bold text-center">What's Next?</h2>

          <div className="grid md:grid-cols-3 gap-4">
            <Card className="hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer border-2 hover:border-primary/50">
              <CardContent className="p-6 space-y-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Palette className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Explore Your Palette</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Discover all 60+ colors customized for you
                  </p>
                  <Link href="/palette">
                    <Button className="w-full" variant="gradient">
                      View Palette
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer border-2 hover:border-primary/50">
              <CardContent className="p-6 space-y-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Sparkles className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Try Virtual Draping</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    See how different colors look on you
                  </p>
                  <Link href="/draping">
                    <Button className="w-full" variant="gradient">
                      Try It Now
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer border-2 hover:border-primary/50">
              <CardContent className="p-6 space-y-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <TrendingUp className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Analyze Wardrobe</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    See which items work with your colors
                  </p>
                  <Link href="/wardrobe">
                    <Button className="w-full" variant="gradient">
                      Start Analysis
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </motion.div>

        {/* Additional Features */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <Card className="bg-gradient-to-r from-pink-500 via-rose-500 to-purple-500 text-white border-0">
            <CardContent className="p-8 text-center space-y-4">
              <Sparkles className="h-12 w-12 mx-auto" />
              <h3 className="text-2xl font-bold">Unlock Premium Features</h3>
              <p className="text-white/90 max-w-2xl mx-auto">
                Get personalized shopping recommendations, makeup matching, and expert consultations
              </p>
              <Button size="lg" variant="secondary" className="mt-4">
                Upgrade Now
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Details Modal */}
      <Dialog open={showDetailsModal} onOpenChange={setShowDetailsModal}>
        <DialogContent onClose={() => setShowDetailsModal(false)}>
          <DialogHeader>
            <DialogTitle>Understanding Your Results</DialogTitle>
            <DialogDescription>
              Here's what your color analysis means
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <h4 className="font-semibold mb-2">Warm Spring Characteristics</h4>
              <p className="text-sm text-muted-foreground">
                As a Warm Spring, you have golden undertones and look best in warm, bright colors. Your coloring is light to medium in depth with clear, vibrant qualities.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Best Colors</h4>
              <p className="text-sm text-muted-foreground">
                Warm peachy pinks, coral, golden yellows, warm reds, turquoise, and warm neutrals like camel and ivory.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Colors to Avoid</h4>
              <p className="text-sm text-muted-foreground">
                Cool pinks, icy blues, black, pure white, and cool grays. These colors can make you look washed out or tired.
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
