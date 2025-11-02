"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import {
  Upload,
  CheckCircle2,
  AlertCircle,
  XCircle,
  Sparkles,
  Plus,
  ShoppingBag
} from "lucide-react"
import { motion } from "framer-motion"
import { wardrobeItems } from "@/lib/mock-data"
import Image from "next/image"

export default function WardrobePage() {
  const [selectedItem, setSelectedItem] = useState<any>(null)
  const [filter, setFilter] = useState<'all' | 'perfect' | 'good' | 'avoid'>('all')

  const filteredItems = filter === 'all'
    ? wardrobeItems
    : wardrobeItems.filter(item => item.compatibility === filter)

  const stats = {
    perfect: wardrobeItems.filter(i => i.compatibility === 'perfect').length,
    good: wardrobeItems.filter(i => i.compatibility === 'good').length,
    avoid: wardrobeItems.filter(i => i.compatibility === 'avoid').length,
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 via-purple-50 to-white py-12 px-4">
      <div className="container mx-auto max-w-7xl space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <h1 className="text-4xl font-bold">Wardrobe Analyzer</h1>
          <p className="text-lg text-muted-foreground">
            Rate your existing clothes and get personalized styling suggestions
          </p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          <Card className="border-2 border-green-200 bg-green-50/50">
            <CardContent className="p-6 text-center">
              <CheckCircle2 className="h-8 w-8 text-green-600 mx-auto mb-2" />
              <div className="text-3xl font-bold text-green-900">{stats.perfect}</div>
              <div className="text-sm text-green-700">Perfect Matches</div>
            </CardContent>
          </Card>
          <Card className="border-2 border-yellow-200 bg-yellow-50/50">
            <CardContent className="p-6 text-center">
              <AlertCircle className="h-8 w-8 text-yellow-600 mx-auto mb-2" />
              <div className="text-3xl font-bold text-yellow-900">{stats.good}</div>
              <div className="text-sm text-yellow-700">Good Matches</div>
            </CardContent>
          </Card>
          <Card className="border-2 border-red-200 bg-red-50/50">
            <CardContent className="p-6 text-center">
              <XCircle className="h-8 w-8 text-red-600 mx-auto mb-2" />
              <div className="text-3xl font-bold text-red-900">{stats.avoid}</div>
              <div className="text-sm text-red-700">Items to Avoid</div>
            </CardContent>
          </Card>
        </div>

        {/* Upload Section */}
        <Card className="border-2 border-dashed border-primary/50 bg-primary/5">
          <CardContent className="p-8">
            <div className="text-center space-y-4">
              <div className="mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <Upload className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Add Items to Your Wardrobe</h3>
                <p className="text-muted-foreground mb-4">
                  Take photos of your clothes to get instant color analysis
                </p>
              </div>
              <Button variant="gradient" size="lg">
                <Plus className="mr-2 h-5 w-5" />
                Upload Photos
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Filters */}
        <Tabs value={filter} onValueChange={(v) => setFilter(v as any)} className="space-y-6">
          <TabsList>
            <TabsTrigger value="all">
              All Items ({wardrobeItems.length})
            </TabsTrigger>
            <TabsTrigger value="perfect">
              <CheckCircle2 className="h-4 w-4 mr-2" />
              Perfect ({stats.perfect})
            </TabsTrigger>
            <TabsTrigger value="good">
              <AlertCircle className="h-4 w-4 mr-2" />
              Good ({stats.good})
            </TabsTrigger>
            <TabsTrigger value="avoid">
              <XCircle className="h-4 w-4 mr-2" />
              Avoid ({stats.avoid})
            </TabsTrigger>
          </TabsList>

          <TabsContent value={filter} className="space-y-4">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card
                    className="overflow-hidden hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer border-2"
                    onClick={() => setSelectedItem(item)}
                  >
                    <div className="relative aspect-[3/4] bg-muted">
                      <div className="absolute inset-0 bg-gradient-to-b from-gray-200 to-gray-300" />
                      <div className="absolute top-2 right-2">
                        {item.compatibility === 'perfect' && (
                          <Badge className="bg-green-500">
                            <CheckCircle2 className="h-3 w-3 mr-1" />
                            Perfect
                          </Badge>
                        )}
                        {item.compatibility === 'good' && (
                          <Badge className="bg-yellow-500">
                            <AlertCircle className="h-3 w-3 mr-1" />
                            Good
                          </Badge>
                        )}
                        {item.compatibility === 'avoid' && (
                          <Badge variant="destructive">
                            <XCircle className="h-3 w-3 mr-1" />
                            Avoid
                          </Badge>
                        )}
                      </div>
                    </div>
                    <CardContent className="p-4 space-y-2">
                      <h3 className="font-semibold">{item.name}</h3>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <div
                            className="w-5 h-5 rounded-full border-2"
                            style={{ backgroundColor: item.hex }}
                          />
                          <span className="text-sm text-muted-foreground">{item.color}</span>
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {item.category}
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Shopping Suggestions */}
        <Card className="bg-gradient-to-r from-pink-500 via-rose-500 to-purple-500 text-white border-0">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-2 text-center md:text-left">
                <h3 className="text-2xl font-bold">Need More Perfect Matches?</h3>
                <p className="text-white/90">
                  Browse curated items in your best colors
                </p>
              </div>
              <Button size="lg" variant="secondary">
                <ShoppingBag className="mr-2 h-5 w-5" />
                Shop Your Colors
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Item Detail Modal */}
      <Dialog open={!!selectedItem} onOpenChange={() => setSelectedItem(null)}>
        <DialogContent onClose={() => setSelectedItem(null)}>
          <DialogHeader>
            <DialogTitle>{selectedItem?.name}</DialogTitle>
            <DialogDescription>Color compatibility analysis</DialogDescription>
          </DialogHeader>
          {selectedItem && (
            <div className="space-y-6 py-4">
              <div className="aspect-[3/4] bg-muted rounded-lg overflow-hidden">
                <div className="w-full h-full bg-gradient-to-b from-gray-200 to-gray-300" />
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Color</span>
                  <div className="flex items-center space-x-2">
                    <div
                      className="w-6 h-6 rounded-full border-2"
                      style={{ backgroundColor: selectedItem.hex }}
                    />
                    <span>{selectedItem.color}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Compatibility</span>
                  {selectedItem.compatibility === 'perfect' && (
                    <Badge className="bg-green-500">
                      <CheckCircle2 className="h-3 w-3 mr-1" />
                      Perfect Match
                    </Badge>
                  )}
                  {selectedItem.compatibility === 'good' && (
                    <Badge className="bg-yellow-500">
                      <AlertCircle className="h-3 w-3 mr-1" />
                      Good Match
                    </Badge>
                  )}
                  {selectedItem.compatibility === 'avoid' && (
                    <Badge variant="destructive">
                      <XCircle className="h-3 w-3 mr-1" />
                      Avoid
                    </Badge>
                  )}
                </div>

                {selectedItem.stylingTips && (
                  <div className="p-4 rounded-lg bg-muted space-y-2">
                    <div className="flex items-center space-x-2">
                      <Sparkles className="h-4 w-4 text-primary" />
                      <span className="font-semibold text-sm">Styling Tips</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {selectedItem.stylingTips}
                    </p>
                  </div>
                )}

                {selectedItem.compatibility === 'perfect' && (
                  <div className="p-4 rounded-lg bg-green-50 border-2 border-green-200">
                    <p className="text-sm text-green-800">
                      This color is perfect for you! Wear it close to your face for maximum impact.
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
