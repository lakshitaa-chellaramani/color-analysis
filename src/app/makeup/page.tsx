"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import {
  Sparkles,
  Heart,
  ShoppingCart,
  Info,
  Palette
} from "lucide-react"
import { motion } from "framer-motion"
import { makeupProducts, occasionOutfits } from "@/lib/mock-data"

export default function MakeupPage() {
  const [selectedProduct, setSelectedProduct] = useState<any>(null)
  const [selectedCategory, setSelectedCategory] = useState("all")

  const categories = [
    { id: "all", label: "All Products" },
    { id: "Foundation", label: "Foundation" },
    { id: "Lipstick", label: "Lipstick" },
    { id: "Eyeshadow", label: "Eyeshadow" },
    { id: "Blush", label: "Blush" },
  ]

  const filteredProducts = selectedCategory === "all"
    ? makeupProducts
    : makeupProducts.filter(p => p.category === selectedCategory)

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 via-purple-50 to-white py-12 px-4">
      <div className="container mx-auto max-w-7xl space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <h1 className="text-4xl font-bold">Makeup Color Matcher</h1>
          <p className="text-lg text-muted-foreground">
            Find your perfect makeup shades based on your color season
          </p>
        </motion.div>

        {/* Season Info Card */}
        <Card className="border-2 border-primary/20 bg-gradient-to-r from-primary/5 to-purple-50/50">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-6">
              <div className="w-20 h-20 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 flex items-center justify-center flex-shrink-0">
                <Sparkles className="h-10 w-10 text-white" />
              </div>
              <div className="flex-1 text-center md:text-left">
                <h2 className="text-2xl font-bold mb-2">Your Season: Warm Spring</h2>
                <p className="text-muted-foreground mb-4">
                  Your makeup should emphasize warm, golden tones. Avoid cool, ashy, or overly dark shades.
                </p>
                <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                  <Badge variant="secondary">Golden undertones</Badge>
                  <Badge variant="secondary">Warm peachy tones</Badge>
                  <Badge variant="secondary">Clear & bright</Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Tips */}
        <div className="grid md:grid-cols-3 gap-4">
          <Card className="border-2">
            <CardContent className="p-6 text-center space-y-3">
              <div className="w-12 h-12 rounded-lg bg-pink-100 flex items-center justify-center mx-auto">
                <Palette className="h-6 w-6 text-pink-600" />
              </div>
              <h3 className="font-semibold">Foundation</h3>
              <p className="text-sm text-muted-foreground">
                Look for golden or yellow-based undertones
              </p>
            </CardContent>
          </Card>
          <Card className="border-2">
            <CardContent className="p-6 text-center space-y-3">
              <div className="w-12 h-12 rounded-lg bg-rose-100 flex items-center justify-center mx-auto">
                <Sparkles className="h-6 w-6 text-rose-600" />
              </div>
              <h3 className="font-semibold">Lipstick</h3>
              <p className="text-sm text-muted-foreground">
                Warm corals, peachy nudes, and warm reds
              </p>
            </CardContent>
          </Card>
          <Card className="border-2">
            <CardContent className="p-6 text-center space-y-3">
              <div className="w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center mx-auto">
                <Heart className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="font-semibold">Blush</h3>
              <p className="text-sm text-muted-foreground">
                Peachy, coral, and warm pink shades
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Product Categories */}
        <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="space-y-6">
          <TabsList className="flex flex-wrap h-auto justify-start">
            {categories.map((cat) => (
              <TabsTrigger key={cat.id} value={cat.id}>
                {cat.label}
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value={selectedCategory} className="space-y-4">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card
                    className="overflow-hidden hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer border-2 hover:border-primary/50"
                    onClick={() => setSelectedProduct(product)}
                  >
                    <div className="relative aspect-square bg-muted">
                      <div
                        className="absolute inset-0"
                        style={{
                          background: `linear-gradient(to bottom, ${product.hex}40, ${product.hex})`
                        }}
                      />
                      <div className="absolute top-2 right-2">
                        <button className="p-2 rounded-full bg-white/90 hover:bg-white transition-colors">
                          <Heart className="h-4 w-4 text-muted-foreground" />
                        </button>
                      </div>
                    </div>
                    <CardContent className="p-4 space-y-2">
                      <Badge variant="outline" className="text-xs">
                        {product.category}
                      </Badge>
                      <h3 className="font-semibold">{product.name}</h3>
                      <p className="text-sm text-muted-foreground">{product.brand}</p>
                      <div className="flex items-center space-x-2 pt-2">
                        <div
                          className="w-6 h-6 rounded-full border-2 border-white shadow"
                          style={{ backgroundColor: product.hex }}
                        />
                        <span className="text-sm font-medium">{product.shade}</span>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Occasion-Based Looks */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Complete Looks by Occasion</h2>

          <div className="grid md:grid-cols-2 gap-6">
            {occasionOutfits.slice(0, 4).map((outfit, index) => (
              <motion.div
                key={outfit.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="border-2 hover:shadow-lg transition-all">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle>{outfit.occasion}</CardTitle>
                        <CardDescription>{outfit.mood}</CardDescription>
                      </div>
                      <Badge variant="secondary">{outfit.colors.length} colors</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex space-x-2">
                      {outfit.colors.map((color, i) => (
                        <div
                          key={i}
                          className="flex-1 h-16 rounded-lg shadow"
                          style={{ backgroundColor: color }}
                        />
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {outfit.description}
                    </p>
                    <Button variant="outline" className="w-full">
                      View Full Look
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Info Banner */}
        <Card className="border-2 border-primary/20 bg-primary/5">
          <CardContent className="p-6 flex items-start space-x-3">
            <Info className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
            <div className="text-sm">
              <p className="font-medium mb-1">Pro Tip</p>
              <p className="text-muted-foreground">
                When in doubt, choose warm-toned makeup with golden undertones. Avoid anything with cool, blue, or purple undertones as they can make you look washed out.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Product Detail Modal */}
      <Dialog open={!!selectedProduct} onOpenChange={() => setSelectedProduct(null)}>
        <DialogContent onClose={() => setSelectedProduct(null)}>
          <DialogHeader>
            <DialogTitle>{selectedProduct?.name}</DialogTitle>
            <DialogDescription>{selectedProduct?.brand}</DialogDescription>
          </DialogHeader>
          {selectedProduct && (
            <div className="space-y-6 py-4">
              <div
                className="w-full h-48 rounded-lg shadow-lg"
                style={{
                  background: `linear-gradient(to bottom, ${selectedProduct.hex}40, ${selectedProduct.hex})`
                }}
              />

              <div className="space-y-4">
                <div>
                  <Badge variant="secondary" className="mb-3">
                    {selectedProduct.category}
                  </Badge>
                  <h3 className="text-xl font-bold mb-2">{selectedProduct.shade}</h3>
                  <p className="text-sm text-muted-foreground">
                    {selectedProduct.description}
                  </p>
                </div>

                <div className="flex items-center space-x-3 p-4 rounded-lg bg-muted">
                  <div
                        className="w-12 h-12 rounded-full border-4 border-white shadow-lg"
                    style={{ backgroundColor: selectedProduct.hex }}
                  />
                  <div>
                    <p className="text-xs text-muted-foreground">Color Code</p>
                    <p className="font-mono font-semibold">{selectedProduct.hex}</p>
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-green-50 border-2 border-green-200">
                  <div className="flex items-center space-x-2 mb-2">
                    <Sparkles className="h-4 w-4 text-green-600" />
                    <span className="font-semibold text-green-900">Perfect for You</span>
                  </div>
                  <p className="text-sm text-green-700">
                    This shade complements your warm spring coloring beautifully
                  </p>
                </div>

                <Button className="w-full" size="lg" variant="gradient">
                  <ShoppingCart className="mr-2 h-5 w-5" />
                  Shop Now
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
