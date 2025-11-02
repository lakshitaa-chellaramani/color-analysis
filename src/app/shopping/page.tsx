"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  Camera,
  Search,
  Star,
  Heart,
  CheckCircle2,
  AlertTriangle,
  ShoppingCart,
  Filter
} from "lucide-react"
import { motion } from "framer-motion"
import { shoppingItems } from "@/lib/mock-data"

export default function ShoppingPage() {
  const [scanMode, setScanMode] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 via-purple-50 to-white py-12 px-4">
      <div className="container mx-auto max-w-7xl space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <h1 className="text-4xl font-bold">Smart Shopping Assistant</h1>
          <p className="text-lg text-muted-foreground">
            Real-time color matching for your shopping needs
          </p>
        </motion.div>

        {/* Scan Section */}
        <Card className="border-2 border-primary/20">
          <CardContent className="p-8">
            <div className="text-center space-y-6">
              <div className="mx-auto w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
                <Camera className="h-10 w-10 text-primary" />
              </div>
              <div>
                <h2 className="text-2xl font-bold mb-2">Instant Color Scan</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Take a photo of any item in-store or online to get instant color compatibility rating
                </p>
              </div>
              <Button
                size="lg"
                variant="gradient"
                onClick={() => setScanMode(!scanMode)}
                className="min-w-[200px]"
              >
                {scanMode ? "Stop Scanning" : "Start Scanning"}
                <Camera className="ml-2 h-5 w-5" />
              </Button>

              {scanMode && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-6 p-6 border-2 border-dashed border-primary rounded-lg bg-primary/5"
                >
                  <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                    <div className="text-center space-y-4">
                      <Camera className="h-16 w-16 text-muted-foreground mx-auto animate-pulse" />
                      <p className="text-muted-foreground">Camera viewfinder would appear here</p>
                      <Button variant="outline">Capture Photo</Button>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Search Section */}
        <Card>
          <CardContent className="p-6">
            <div className="flex space-x-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  placeholder="Search for products..."
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Button variant="outline">
                <Filter className="mr-2 h-4 w-4" />
                Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Shopping Results */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">Recommended for You</h2>
            <p className="text-sm text-muted-foreground">
              {shoppingItems.length} items in your colors
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {shoppingItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="overflow-hidden hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer border-2">
                  <div className="relative aspect-[3/4] bg-muted">
                    <div className="absolute inset-0 bg-gradient-to-b from-gray-200 to-gray-300" />
                    <div className="absolute top-3 left-3 right-3 flex items-start justify-between">
                      {item.rating === 'perfect' && (
                        <Badge className="bg-green-500">
                          <CheckCircle2 className="h-3 w-3 mr-1" />
                          Perfect Match
                        </Badge>
                      )}
                      <button className="ml-auto p-2 rounded-full bg-white/90 hover:bg-white transition-colors">
                        <Heart className="h-5 w-5 text-muted-foreground" />
                      </button>
                    </div>
                  </div>
                  <CardContent className="p-4 space-y-3">
                    <div>
                      <h3 className="font-semibold text-lg mb-1">{item.name}</h3>
                      <p className="text-sm text-muted-foreground">{item.brand}</p>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div
                          className="w-6 h-6 rounded-full border-2"
                          style={{ backgroundColor: item.hex }}
                        />
                        <span className="text-sm font-medium">{item.color}</span>
                      </div>
                      <div className="text-lg font-bold">${item.price}</div>
                    </div>

                    {item.alternativeColors && item.alternativeColors.length > 0 && (
                      <div className="pt-2 border-t">
                        <p className="text-xs text-muted-foreground mb-2">
                          Also available in your colors:
                        </p>
                        <div className="flex space-x-2">
                          {item.alternativeColors.map((color, i) => (
                            <Badge key={i} variant="outline" className="text-xs">
                              {color}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}

                    <Button className="w-full" variant="gradient">
                      <ShoppingCart className="mr-2 h-4 w-4" />
                      Add to Cart
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Color Match Guide */}
        <Card className="border-2 border-primary/20 bg-primary/5">
          <CardHeader>
            <CardTitle>Understanding Color Ratings</CardTitle>
            <CardDescription>What do the ratings mean?</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-start space-x-3 p-3 rounded-lg bg-green-50 border-2 border-green-200">
              <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-semibold text-green-900">Perfect Match</p>
                <p className="text-sm text-green-700">
                  This color is in your optimal palette and will enhance your natural features
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3 p-3 rounded-lg bg-yellow-50 border-2 border-yellow-200">
              <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-semibold text-yellow-900">Good Match</p>
                <p className="text-sm text-yellow-700">
                  This color works well but may not be your absolute best
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* CTA */}
        <Card className="bg-gradient-to-r from-pink-500 via-rose-500 to-purple-500 text-white border-0">
          <CardContent className="p-8 text-center space-y-4">
            <h3 className="text-2xl font-bold">Shop Smarter, Not Harder</h3>
            <p className="text-white/90 max-w-2xl mx-auto">
              Never waste money on clothes that don't suit you. Our AI ensures every purchase enhances your natural beauty.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
