"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  BookOpen,
  Play,
  CheckCircle2,
  Clock,
  Award,
  Sparkles,
  Users,
  TrendingUp
} from "lucide-react"
import { motion } from "framer-motion"
import { educationModules } from "@/lib/mock-data"

export default function EducationPage() {
  const [completedModules, setCompletedModules] = useState<string[]>([])

  const toggleComplete = (moduleId: string) => {
    if (completedModules.includes(moduleId)) {
      setCompletedModules(completedModules.filter(id => id !== moduleId))
    } else {
      setCompletedModules([...completedModules, moduleId])
    }
  }

  const progressPercentage = (completedModules.length / educationModules.length) * 100

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 via-purple-50 to-white py-12 px-4">
      <div className="container mx-auto max-w-7xl space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <h1 className="text-4xl font-bold">Color Education Hub</h1>
          <p className="text-lg text-muted-foreground">
            Master the art of color analysis with interactive tutorials
          </p>
        </motion.div>

        {/* Progress Card */}
        <Card className="border-2 border-primary/20 bg-gradient-to-r from-primary/5 to-purple-50/50">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-6">
              <div className="w-20 h-20 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 flex items-center justify-center flex-shrink-0">
                <Award className="h-10 w-10 text-white" />
              </div>
              <div className="flex-1 text-center md:text-left space-y-3">
                <div>
                  <h2 className="text-2xl font-bold mb-1">Your Learning Progress</h2>
                  <p className="text-muted-foreground">
                    {completedModules.length} of {educationModules.length} modules completed
                  </p>
                </div>
                <div className="space-y-2">
                  <Progress value={progressPercentage} className="h-3" />
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{Math.round(progressPercentage)}% Complete</span>
                    {progressPercentage === 100 && (
                      <Badge className="bg-green-500">
                        <CheckCircle2 className="h-3 w-3 mr-1" />
                        All Done!
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Learning Modules */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Interactive Tutorials</h2>

          <div className="grid gap-6">
            {educationModules.map((module, index) => {
              const isCompleted = completedModules.includes(module.id)

              return (
                <motion.div
                  key={module.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className={`border-2 hover:shadow-lg transition-all ${
                    isCompleted ? 'border-green-200 bg-green-50/30' : ''
                  }`}>
                    <CardContent className="p-6">
                      <div className="flex flex-col md:flex-row items-start space-y-4 md:space-y-0 md:space-x-6">
                        <div className={`w-16 h-16 rounded-lg flex items-center justify-center flex-shrink-0 ${
                          isCompleted ? 'bg-green-100' : 'bg-primary/10'
                        }`}>
                          {isCompleted ? (
                            <CheckCircle2 className="h-8 w-8 text-green-600" />
                          ) : (
                            <Play className="h-8 w-8 text-primary" />
                          )}
                        </div>

                        <div className="flex-1 space-y-3">
                          <div>
                            <div className="flex items-start justify-between mb-2">
                              <h3 className="text-xl font-semibold">{module.title}</h3>
                              <Badge variant="outline" className="ml-4">
                                <Clock className="h-3 w-3 mr-1" />
                                {module.duration}
                              </Badge>
                            </div>
                            <div className="flex flex-wrap gap-2">
                              {module.topics.map((topic, i) => (
                                <Badge key={i} variant="secondary">
                                  {topic}
                                </Badge>
                              ))}
                            </div>
                          </div>

                          <div className="flex space-x-3">
                            <Button variant="gradient">
                              <Play className="mr-2 h-4 w-4" />
                              {isCompleted ? 'Review' : 'Start'} Module
                            </Button>
                            <Button
                              variant="outline"
                              onClick={() => toggleComplete(module.id)}
                            >
                              {isCompleted ? 'Mark Incomplete' : 'Mark Complete'}
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Quick Tips Section */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Quick Color Tips</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              {
                title: "The Vein Test",
                description: "Check your wrist veins in natural light. Green = warm, Blue = cool, Both = neutral undertones.",
                icon: TrendingUp
              },
              {
                title: "White vs Ivory",
                description: "Hold both near your face. If ivory looks better, you're warm-toned. If bright white wins, you're cool-toned.",
                icon: Sparkles
              },
              {
                title: "Jewelry Test",
                description: "Does gold or silver look better on you? Gold typically suits warm tones, silver suits cool tones.",
                icon: Award
              },
              {
                title: "Celebrity Inspiration",
                description: "Find celebrities with your coloring and see what colors they wear successfully.",
                icon: Users
              },
              {
                title: "Lighting Matters",
                description: "Always test colors in natural daylight. Artificial lighting can distort how colors appear.",
                icon: BookOpen
              },
              {
                title: "Start with Neutrals",
                description: "Build your wardrobe foundation with neutrals in your season, then add accent colors.",
                icon: CheckCircle2
              }
            ].map((tip, index) => {
              const Icon = tip.icon
              return (
                <motion.div
                  key={tip.title}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 + index * 0.05 }}
                >
                  <Card className="border-2 hover:shadow-lg transition-all h-full">
                    <CardContent className="p-6 space-y-3">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <h3 className="font-semibold">{tip.title}</h3>
                      <p className="text-sm text-muted-foreground">{tip.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Common Mistakes */}
        <Card className="border-2 border-primary/20">
          <CardHeader>
            <CardTitle>Common Color Mistakes to Avoid</CardTitle>
            <CardDescription>Learn from these frequent errors</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              {
                mistake: "Wearing all black",
                solution: "Black can be harsh on many skin tones. Try charcoal, deep brown, or navy instead."
              },
              {
                mistake: "Ignoring undertones",
                solution: "Your undertone is more important than your skin depth. Cool colors on warm skin (and vice versa) never works well."
              },
              {
                mistake: "Following trends blindly",
                solution: "Not every trendy color will suit you. Adapt trends to your palette by choosing your season's version of the color."
              },
              {
                mistake: "Matching everything",
                solution: "Wearing head-to-toe matching looks dated. Mix colors within your palette for a modern look."
              }
            ].map((item, index) => (
              <div
                key={index}
                className="p-4 rounded-lg bg-muted/50 space-y-2"
              >
                <div className="flex items-start space-x-2">
                  <Badge variant="destructive" className="mt-0.5">
                    ✕
                  </Badge>
                  <div className="flex-1">
                    <p className="font-semibold">{item.mistake}</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      <strong>Solution:</strong> {item.solution}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* CTA */}
        <Card className="bg-gradient-to-r from-pink-500 via-rose-500 to-purple-500 text-white border-0">
          <CardContent className="p-8 text-center space-y-4">
            <BookOpen className="h-12 w-12 mx-auto" />
            <h3 className="text-2xl font-bold">Ready to Apply Your Knowledge?</h3>
            <p className="text-white/90 max-w-2xl mx-auto">
              Now that you understand color theory, start building your perfect wardrobe
            </p>
            <Button size="lg" variant="secondary" className="mt-4">
              Analyze Your Wardrobe
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
