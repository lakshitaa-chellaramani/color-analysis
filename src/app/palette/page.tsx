"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import {
  Palette,
  Download,
  Share2,
  Copy,
  Check,
  Info,
  Sparkles
} from "lucide-react"
import { motion } from "framer-motion"
import { colorPalettes } from "@/lib/mock-data"

export default function PalettePage() {
  const [selectedColor, setSelectedColor] = useState<any>(null)
  const [copiedColor, setCopiedColor] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<string>("all")

  const palette = colorPalettes['spring-warm']

  const copyToClipboard = (text: string, colorId: string) => {
    navigator.clipboard.writeText(text)
    setCopiedColor(colorId)
    setTimeout(() => setCopiedColor(null), 2000)
  }

  const filterColors = (category: string) => {
    if (category === 'all') return palette
    return palette.filter(color => color.category === category)
  }

  const categories = [
    { id: 'all', label: 'All Colors', count: palette.length },
    { id: 'neutral', label: 'Neutrals', count: palette.filter(c => c.category === 'neutral').length },
    { id: 'accent', label: 'Accents', count: palette.filter(c => c.category === 'accent').length },
    { id: 'power', label: 'Power Colors', count: palette.filter(c => c.category === 'power').length },
    { id: 'metallic', label: 'Metallics', count: palette.filter(c => c.category === 'metallic').length },
    { id: 'white', label: 'Whites', count: palette.filter(c => c.category === 'white').length },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 via-purple-50 to-white py-12 px-4">
      <div className="container mx-auto max-w-7xl space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-4xl font-bold mb-2">Your Color Palette</h1>
              <p className="text-lg text-muted-foreground">
                Warm Spring • 60+ personalized colors
              </p>
            </div>
            <div className="flex space-x-3">
              <Button variant="outline">
                <Download className="mr-2 h-4 w-4" />
                Download
              </Button>
              <Button variant="outline">
                <Share2 className="mr-2 h-4 w-4" />
                Share
              </Button>
            </div>
          </div>

          {/* Info Banner */}
          <Card className="border-2 border-primary/20 bg-primary/5">
            <CardContent className="p-4 flex items-start space-x-3">
              <Info className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
              <div className="text-sm">
                <p className="font-medium mb-1">How to use your palette</p>
                <p className="text-muted-foreground">
                  Colors marked "Close to face" are best for tops, dresses, and scarves. Others can be worn anywhere. Click any color for detailed information.
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Color Categories */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="flex flex-wrap justify-start h-auto p-1 gap-2">
            {categories.map((category) => (
              <TabsTrigger
                key={category.id}
                value={category.id}
                className="flex items-center space-x-2"
              >
                <span>{category.label}</span>
                <Badge variant="secondary" className="ml-1">
                  {category.count}
                </Badge>
              </TabsTrigger>
            ))}
          </TabsList>

          {categories.map((category) => (
            <TabsContent key={category.id} value={category.id} className="space-y-6">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {filterColors(category.id).map((color, index) => (
                  <motion.div
                    key={color.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={() => setSelectedColor(color)}
                    className="group cursor-pointer"
                  >
                    <Card className="overflow-hidden hover:shadow-xl transition-all hover:-translate-y-1 border-2 hover:border-primary/50">
                      <div
                        className="aspect-square relative"
                        style={{ backgroundColor: color.hex }}
                      >
                        {color.category === 'power' && (
                          <div className="absolute top-2 right-2">
                            <Badge variant="secondary" className="bg-white/90">
                              <Sparkles className="h-3 w-3 mr-1" />
                              Power
                            </Badge>
                          </div>
                        )}
                      </div>
                      <CardContent className="p-3 space-y-1">
                        <h3 className="font-semibold text-sm truncate">{color.name}</h3>
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <span>{color.hex}</span>
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              copyToClipboard(color.hex, color.id)
                            }}
                            className="p-1 hover:bg-muted rounded transition-colors"
                          >
                            {copiedColor === color.id ? (
                              <Check className="h-3 w-3 text-green-500" />
                            ) : (
                              <Copy className="h-3 w-3" />
                            )}
                          </button>
                        </div>
                        <Badge
                          variant="outline"
                          className="text-xs"
                        >
                          {color.placement}
                        </Badge>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>

        {/* Color Combinations Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-4"
        >
          <h2 className="text-2xl font-bold">Recommended Color Combinations</h2>

          <div className="grid md:grid-cols-3 gap-4">
            {[
              { name: "Professional", colors: ["#C19A6B", "#FFFFFF", "#FFD700"] },
              { name: "Casual", colors: ["#FFDAB9", "#C19A6B", "#40E0D0"] },
              { name: "Evening", colors: ["#DC143C", "#FFD700", "#000000"] }
            ].map((combo, index) => (
              <Card key={combo.name} className="overflow-hidden hover:shadow-lg transition-all">
                <CardContent className="p-0">
                  <div className="flex h-24">
                    {combo.colors.map((color, i) => (
                      <div
                        key={i}
                        className="flex-1"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold">{combo.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      Perfect for {combo.name.toLowerCase()} occasions
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>

        {/* Tips Section */}
        <Card className="bg-gradient-to-r from-pink-500 via-rose-500 to-purple-500 text-white border-0">
          <CardContent className="p-8 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                <Palette className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Pro Tip</h3>
                <p className="text-white/90">
                  Start with neutrals as your base and add accent colors near your face for maximum impact
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Color Detail Modal */}
      <Dialog open={!!selectedColor} onOpenChange={() => setSelectedColor(null)}>
        <DialogContent onClose={() => setSelectedColor(null)}>
          <DialogHeader>
            <DialogTitle>Color Details</DialogTitle>
            <DialogDescription>Everything about this color</DialogDescription>
          </DialogHeader>
          {selectedColor && (
            <div className="space-y-6 py-4">
              {/* Color Swatch */}
              <div
                className="w-full h-32 rounded-lg shadow-lg"
                style={{ backgroundColor: selectedColor.hex }}
              />

              {/* Color Info */}
              <div className="space-y-4">
                <div>
                  <h3 className="text-2xl font-bold mb-2">{selectedColor.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    Pantone: {selectedColor.pantone}
                  </p>
                </div>

                {/* Color Codes */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-lg bg-muted/50">
                    <p className="text-xs text-muted-foreground mb-1">HEX</p>
                    <div className="flex items-center justify-between">
                      <p className="font-mono font-semibold">{selectedColor.hex}</p>
                      <button
                        onClick={() => copyToClipboard(selectedColor.hex, `hex-${selectedColor.id}`)}
                        className="p-1 hover:bg-muted rounded"
                      >
                        {copiedColor === `hex-${selectedColor.id}` ? (
                          <Check className="h-4 w-4 text-green-500" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </div>
                  <div className="p-3 rounded-lg bg-muted/50">
                    <p className="text-xs text-muted-foreground mb-1">RGB</p>
                    <div className="flex items-center justify-between">
                      <p className="font-mono font-semibold text-sm">{selectedColor.rgb}</p>
                      <button
                        onClick={() => copyToClipboard(selectedColor.rgb, `rgb-${selectedColor.id}`)}
                        className="p-1 hover:bg-muted rounded"
                      >
                        {copiedColor === `rgb-${selectedColor.id}` ? (
                          <Check className="h-4 w-4 text-green-500" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Usage Info */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Category</span>
                    <Badge>{selectedColor.category}</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Best Placement</span>
                    <span className="text-sm text-muted-foreground">{selectedColor.placement}</span>
                  </div>
                </div>

                {/* Tips */}
                <div className="p-4 rounded-lg bg-primary/5 border-2 border-primary/20">
                  <h4 className="font-semibold mb-2">Styling Tip</h4>
                  <p className="text-sm text-muted-foreground">
                    {selectedColor.category === 'power'
                      ? "This is one of your power colors! Wear it when you want to make a strong impression and command attention."
                      : selectedColor.category === 'neutral'
                      ? "Perfect as a wardrobe staple. This neutral works anywhere and pairs beautifully with your accent colors."
                      : selectedColor.category === 'accent'
                      ? "Use this color to add personality to your outfits. It's especially flattering near your face."
                      : "This color enhances your natural coloring. Wear it when you want to look polished and put-together."}
                  </p>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
