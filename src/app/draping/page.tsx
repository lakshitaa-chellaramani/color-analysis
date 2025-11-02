"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import {
  Camera,
  ArrowLeftRight,
  CheckCircle2,
  XCircle,
  Info,
  Sparkles,
  Upload
} from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { drapingColors } from "@/lib/mock-data"

export default function DrapingPage() {
  const [selectedHarmoniousColor, setSelectedHarmoniousColor] = useState(drapingColors.harmonious[0])
  const [selectedDiscordantColor, setSelectedDiscordantColor] = useState(drapingColors.discordant[0])
  const [comparisonMode, setComparisonMode] = useState<'harmonious' | 'discordant' | 'comparison'>('harmonious')
  const [sliderPosition, setSliderPosition] = useState(50)

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 via-purple-50 to-white py-12 px-4">
      <div className="container mx-auto max-w-7xl space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-4"
        >
          <h1 className="text-4xl font-bold">Virtual Color Draping</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See how different colors affect your appearance. Compare your best colors with ones to avoid.
          </p>
        </motion.div>

        {/* Upload Photo Section */}
        <Card className="border-2 border-primary/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 flex items-center justify-center">
                  <Camera className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Using Demo Photo</h3>
                  <p className="text-sm text-muted-foreground">
                    Upload your own photo for personalized results
                  </p>
                </div>
              </div>
              <Button variant="outline">
                <Upload className="mr-2 h-4 w-4" />
                Upload Photo
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Color Selection Panel */}
          <div className="lg:col-span-1 space-y-6">
            <Card className="border-2">
              <CardHeader>
                <CardTitle>Select Colors to Compare</CardTitle>
                <CardDescription>
                  Choose from your harmonious and discordant colors
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Harmonious Colors */}
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="h-5 w-5 text-green-500" />
                    <h4 className="font-semibold">Your Best Colors</h4>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {drapingColors.harmonious.map((color) => (
                      <button
                        key={color.name}
                        onClick={() => setSelectedHarmoniousColor(color)}
                        className={`group relative aspect-square rounded-lg transition-all ${
                          selectedHarmoniousColor.name === color.name
                            ? "ring-4 ring-primary shadow-xl scale-105"
                            : "hover:scale-105 hover:shadow-lg"
                        }`}
                        style={{ backgroundColor: color.hex }}
                      >
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 rounded-lg transition-colors" />
                        <div className="absolute bottom-1 left-1 right-1">
                          <Badge variant="secondary" className="text-xs w-full justify-center">
                            {color.name}
                          </Badge>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Discordant Colors */}
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <XCircle className="h-5 w-5 text-red-500" />
                    <h4 className="font-semibold">Colors to Avoid</h4>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {drapingColors.discordant.map((color) => (
                      <button
                        key={color.name}
                        onClick={() => setSelectedDiscordantColor(color)}
                        className={`group relative aspect-square rounded-lg transition-all ${
                          selectedDiscordantColor.name === color.name
                            ? "ring-4 ring-destructive shadow-xl scale-105"
                            : "hover:scale-105 hover:shadow-lg"
                        }`}
                        style={{ backgroundColor: color.hex }}
                      >
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 rounded-lg transition-colors" />
                        <div className="absolute bottom-1 left-1 right-1">
                          <Badge variant="secondary" className="text-xs w-full justify-center">
                            {color.name}
                          </Badge>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* View Mode Toggle */}
                <div className="space-y-2">
                  <h4 className="font-semibold text-sm">View Mode</h4>
                  <div className="flex flex-col space-y-2">
                    <Button
                      variant={comparisonMode === 'harmonious' ? 'default' : 'outline'}
                      onClick={() => setComparisonMode('harmonious')}
                      className="w-full justify-start"
                    >
                      <CheckCircle2 className="mr-2 h-4 w-4" />
                      Best Color
                    </Button>
                    <Button
                      variant={comparisonMode === 'discordant' ? 'default' : 'outline'}
                      onClick={() => setComparisonMode('discordant')}
                      className="w-full justify-start"
                    >
                      <XCircle className="mr-2 h-4 w-4" />
                      Avoid Color
                    </Button>
                    <Button
                      variant={comparisonMode === 'comparison' ? 'default' : 'outline'}
                      onClick={() => setComparisonMode('comparison')}
                      className="w-full justify-start"
                    >
                      <ArrowLeftRight className="mr-2 h-4 w-4" />
                      Side by Side
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Preview Panel */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="border-2 overflow-hidden">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Color Draping Preview</CardTitle>
                  <Badge variant="secondary">Demo</Badge>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <AnimatePresence mode="wait">
                  {/* Single Color View */}
                  {comparisonMode !== 'comparison' && (
                    <motion.div
                      key={comparisonMode}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-0"
                    >
                      {/* Image Area */}
                      <div className="relative aspect-[4/3] bg-muted flex items-center justify-center overflow-hidden">
                        {/* Demo placeholder image */}
                        <div className="absolute inset-0 bg-gradient-to-b from-gray-200 to-gray-300" />

                        {/* Color drape overlay */}
                        <div
                          className="absolute bottom-0 left-0 right-0 h-32 opacity-80"
                          style={{
                            backgroundColor: comparisonMode === 'harmonious'
                              ? selectedHarmoniousColor.hex
                              : selectedDiscordantColor.hex
                          }}
                        />

                        {/* Info overlay */}
                        <div className="absolute top-4 left-4 right-4">
                          <Card className="border-2 bg-white/95 backdrop-blur">
                            <CardContent className="p-4">
                              <div className="flex items-start space-x-3">
                                {comparisonMode === 'harmonious' ? (
                                  <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                                ) : (
                                  <XCircle className="h-5 w-5 text-red-500 mt-0.5 flex-shrink-0" />
                                )}
                                <div className="flex-1 min-w-0">
                                  <h4 className="font-semibold mb-1">
                                    {comparisonMode === 'harmonious'
                                      ? selectedHarmoniousColor.name
                                      : selectedDiscordantColor.name}
                                  </h4>
                                  <p className="text-sm text-muted-foreground">
                                    {comparisonMode === 'harmonious'
                                      ? selectedHarmoniousColor.effect
                                      : selectedDiscordantColor.effect}
                                  </p>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* Comparison View */}
                  {comparisonMode === 'comparison' && (
                    <motion.div
                      key="comparison"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="relative aspect-[4/3] bg-muted overflow-hidden"
                    >
                      {/* Split view container */}
                      <div className="relative h-full flex">
                        {/* Left side - Harmonious */}
                        <div
                          className="relative h-full"
                          style={{ width: `${sliderPosition}%` }}
                        >
                          <div className="absolute inset-0 bg-gradient-to-b from-gray-200 to-gray-300" />
                          <div
                            className="absolute bottom-0 left-0 right-0 h-32 opacity-80"
                            style={{ backgroundColor: selectedHarmoniousColor.hex }}
                          />
                          <div className="absolute top-4 left-4">
                            <Badge className="bg-green-500">
                              <CheckCircle2 className="h-3 w-3 mr-1" />
                              {selectedHarmoniousColor.name}
                            </Badge>
                          </div>
                        </div>

                        {/* Right side - Discordant */}
                        <div
                          className="relative h-full"
                          style={{ width: `${100 - sliderPosition}%` }}
                        >
                          <div className="absolute inset-0 bg-gradient-to-b from-gray-200 to-gray-300" />
                          <div
                            className="absolute bottom-0 left-0 right-0 h-32 opacity-80"
                            style={{ backgroundColor: selectedDiscordantColor.hex }}
                          />
                          <div className="absolute top-4 right-4">
                            <Badge variant="destructive">
                              <XCircle className="h-3 w-3 mr-1" />
                              {selectedDiscordantColor.name}
                            </Badge>
                          </div>
                        </div>

                        {/* Slider */}
                        <div
                          className="absolute top-0 bottom-0 w-1 bg-white shadow-lg cursor-ew-resize z-10"
                          style={{ left: `${sliderPosition}%` }}
                        >
                          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center">
                            <ArrowLeftRight className="h-4 w-4" />
                          </div>
                        </div>
                      </div>

                      {/* Slider control */}
                      <div className="absolute bottom-4 left-4 right-4">
                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={sliderPosition}
                          onChange={(e) => setSliderPosition(Number(e.target.value))}
                          className="w-full"
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </CardContent>
            </Card>

            {/* Explanation Cards */}
            <div className="grid md:grid-cols-2 gap-4">
              <Card className="border-2 border-green-200 bg-green-50/50">
                <CardContent className="p-4 space-y-3">
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="h-5 w-5 text-green-600" />
                    <h3 className="font-semibold text-green-900">Why This Works</h3>
                  </div>
                  <p className="text-sm text-green-800">
                    {selectedHarmoniousColor.effect}
                  </p>
                  <div className="pt-2">
                    <Badge variant="secondary" className="bg-green-100 text-green-900">
                      Recommended
                    </Badge>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 border-red-200 bg-red-50/50">
                <CardContent className="p-4 space-y-3">
                  <div className="flex items-center space-x-2">
                    <XCircle className="h-5 w-5 text-red-600" />
                    <h3 className="font-semibold text-red-900">Why to Avoid</h3>
                  </div>
                  <p className="text-sm text-red-800">
                    {selectedDiscordantColor.effect}
                  </p>
                  <div className="pt-2">
                    <Badge variant="secondary" className="bg-red-100 text-red-900">
                      Not Recommended
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Info Banner */}
            <Card className="border-2 border-primary/20 bg-primary/5">
              <CardContent className="p-4 flex items-start space-x-3">
                <Info className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <div className="text-sm">
                  <p className="font-medium mb-1">Pro Tip</p>
                  <p className="text-muted-foreground">
                    Try the side-by-side comparison to see the dramatic difference between colors that enhance your natural beauty and those that don't.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* CTA */}
        <Card className="bg-gradient-to-r from-pink-500 via-rose-500 to-purple-500 text-white border-0">
          <CardContent className="p-8 text-center space-y-4">
            <Sparkles className="h-12 w-12 mx-auto" />
            <h3 className="text-2xl font-bold">Ready to Shop Your Colors?</h3>
            <p className="text-white/90 max-w-2xl mx-auto">
              Use our shopping assistant to find items in your perfect colors
            </p>
            <Button size="lg" variant="secondary" className="mt-4">
              Go Shopping
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
