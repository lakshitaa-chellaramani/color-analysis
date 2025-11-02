"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Upload,
  Camera,
  Sun,
  Moon,
  Cloud,
  Check,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Loader2
} from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { useRouter } from "next/navigation"

type Step = 'intro' | 'photos' | 'quiz' | 'analyzing' | 'complete'

interface QuizAnswer {
  question: string
  answer: string
}

const quizQuestions = [
  {
    id: 1,
    question: "Which metal looks best on you?",
    options: ["Gold", "Silver", "Both equally", "Not sure"]
  },
  {
    id: 2,
    question: "What color are the veins on your wrist?",
    options: ["Blue/Purple", "Green", "Blue-green", "Can't tell"]
  },
  {
    id: 3,
    question: "How does your skin react to sun exposure?",
    options: ["Burns easily", "Tans gradually", "Tans quickly", "Rarely burns"]
  },
  {
    id: 4,
    question: "What's your natural hair color?",
    options: ["Blonde", "Light brown", "Dark brown", "Black", "Red"]
  },
  {
    id: 5,
    question: "What's your eye color?",
    options: ["Blue", "Green", "Hazel", "Brown", "Gray"]
  },
  {
    id: 6,
    question: "Which white looks better on you?",
    options: ["Bright white", "Cream/ivory", "Not sure"]
  }
]

export default function AnalysisPage() {
  const router = useRouter()
  const [step, setStep] = useState<Step>('intro')
  const [uploadedPhotos, setUploadedPhotos] = useState<File[]>([])
  const [quizAnswers, setQuizAnswers] = useState<QuizAnswer[]>([])
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [analyzing, setAnalyzing] = useState(false)

  const progressPercentage = {
    intro: 0,
    photos: 33,
    quiz: 66,
    analyzing: 90,
    complete: 100
  }[step]

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files
    if (files) {
      const newPhotos = Array.from(files).slice(0, 5 - uploadedPhotos.length)
      setUploadedPhotos([...uploadedPhotos, ...newPhotos])
    }
  }

  const removePhoto = (index: number) => {
    setUploadedPhotos(uploadedPhotos.filter((_, i) => i !== index))
  }

  const handleQuizAnswer = (answer: string) => {
    const currentQuestion = quizQuestions[currentQuestionIndex]
    const newAnswers = [...quizAnswers, { question: currentQuestion.question, answer }]
    setQuizAnswers(newAnswers)

    if (currentQuestionIndex < quizQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
    } else {
      handleStartAnalysis()
    }
  }

  const handleStartAnalysis = () => {
    setStep('analyzing')
    setAnalyzing(true)

    // Simulate AI analysis
    setTimeout(() => {
      setAnalyzing(false)
      router.push('/results')
    }, 4000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 via-purple-50 to-white py-12 px-4">
      <div className="container mx-auto max-w-4xl">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-muted-foreground">
              {step === 'intro' && 'Get Started'}
              {step === 'photos' && 'Upload Photos'}
              {step === 'quiz' && 'Quick Quiz'}
              {step === 'analyzing' && 'Analyzing'}
              {step === 'complete' && 'Complete'}
            </span>
            <span className="text-sm font-medium text-muted-foreground">
              {progressPercentage}%
            </span>
          </div>
          <Progress value={progressPercentage} className="h-2" />
        </div>

        <AnimatePresence mode="wait">
          {/* Intro Step */}
          {step === 'intro' && (
            <motion.div
              key="intro"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              <Card className="border-2">
                <CardHeader className="text-center space-y-4">
                  <div className="mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                    <Sparkles className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="text-3xl">Discover Your Perfect Colors</CardTitle>
                  <CardDescription className="text-lg">
                    Our AI will analyze your unique features to create your personalized color palette
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid gap-4">
                    <div className="flex items-start space-x-3 p-4 rounded-lg bg-muted/50">
                      <Camera className="h-5 w-5 text-primary mt-0.5" />
                      <div>
                        <h4 className="font-semibold mb-1">Step 1: Photos</h4>
                        <p className="text-sm text-muted-foreground">
                          Upload 3-5 photos in different lighting conditions
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3 p-4 rounded-lg bg-muted/50">
                      <Sparkles className="h-5 w-5 text-primary mt-0.5" />
                      <div>
                        <h4 className="font-semibold mb-1">Step 2: Quick Quiz</h4>
                        <p className="text-sm text-muted-foreground">
                          Answer a few questions about your preferences
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3 p-4 rounded-lg bg-muted/50">
                      <Check className="h-5 w-5 text-primary mt-0.5" />
                      <div>
                        <h4 className="font-semibold mb-1">Step 3: Get Results</h4>
                        <p className="text-sm text-muted-foreground">
                          Receive your personalized color analysis and palette
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4">
                    <Button
                      onClick={() => setStep('photos')}
                      size="lg"
                      className="w-full"
                      variant="gradient"
                    >
                      Start Analysis
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </div>

                  <p className="text-xs text-center text-muted-foreground">
                    Takes about 5-10 minutes • Your photos are processed securely
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Photo Upload Step */}
          {step === 'photos' && (
            <motion.div
              key="photos"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              <Card className="border-2">
                <CardHeader>
                  <CardTitle className="text-2xl">Upload Your Photos</CardTitle>
                  <CardDescription>
                    Upload 3-5 photos in different lighting for best results
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Lighting Tips */}
                  <div className="grid grid-cols-3 gap-3">
                    <div className="text-center p-3 rounded-lg bg-muted/50">
                      <Sun className="h-6 w-6 text-yellow-500 mx-auto mb-2" />
                      <p className="text-xs font-medium">Natural Light</p>
                    </div>
                    <div className="text-center p-3 rounded-lg bg-muted/50">
                      <Cloud className="h-6 w-6 text-gray-500 mx-auto mb-2" />
                      <p className="text-xs font-medium">Overcast</p>
                    </div>
                    <div className="text-center p-3 rounded-lg bg-muted/50">
                      <Moon className="h-6 w-6 text-purple-500 mx-auto mb-2" />
                      <p className="text-xs font-medium">Indoor</p>
                    </div>
                  </div>

                  {/* Upload Area */}
                  <div className="space-y-4">
                    <label
                      htmlFor="photo-upload"
                      className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed rounded-lg cursor-pointer bg-muted/20 hover:bg-muted/40 transition-colors"
                    >
                      <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <Upload className="h-10 w-10 text-muted-foreground mb-3" />
                        <p className="mb-2 text-sm font-medium">
                          <span className="text-primary">Click to upload</span> or drag and drop
                        </p>
                        <p className="text-xs text-muted-foreground">
                          PNG, JPG up to 10MB ({uploadedPhotos.length}/5 photos)
                        </p>
                      </div>
                      <Input
                        id="photo-upload"
                        type="file"
                        className="hidden"
                        accept="image/*"
                        multiple
                        onChange={handleFileUpload}
                        disabled={uploadedPhotos.length >= 5}
                      />
                    </label>

                    {/* Uploaded Photos */}
                    {uploadedPhotos.length > 0 && (
                      <div className="grid grid-cols-3 gap-3">
                        {uploadedPhotos.map((photo, index) => (
                          <div
                            key={index}
                            className="relative aspect-square rounded-lg overflow-hidden border-2 border-primary/20 group"
                          >
                            <img
                              src={URL.createObjectURL(photo)}
                              alt={`Upload ${index + 1}`}
                              className="w-full h-full object-cover"
                            />
                            <button
                              onClick={() => removePhoto(index)}
                              className="absolute top-2 right-2 bg-destructive text-destructive-foreground rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              <span className="sr-only">Remove</span>
                              ✕
                            </button>
                            <div className="absolute bottom-2 left-2">
                              <Badge variant="secondary" className="text-xs">
                                Photo {index + 1}
                              </Badge>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Navigation */}
                  <div className="flex space-x-3">
                    <Button
                      onClick={() => setStep('intro')}
                      variant="outline"
                      className="flex-1"
                    >
                      <ArrowLeft className="mr-2 h-4 w-4" />
                      Back
                    </Button>
                    <Button
                      onClick={() => setStep('quiz')}
                      disabled={uploadedPhotos.length < 3}
                      className="flex-1"
                      variant="gradient"
                    >
                      Continue
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Quiz Step */}
          {step === 'quiz' && (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              <Card className="border-2">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-2xl">Quick Quiz</CardTitle>
                    <Badge variant="secondary">
                      {currentQuestionIndex + 1} / {quizQuestions.length}
                    </Badge>
                  </div>
                  <CardDescription>
                    Help us refine your analysis
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">
                      {quizQuestions[currentQuestionIndex].question}
                    </h3>

                    <div className="grid gap-3">
                      {quizQuestions[currentQuestionIndex].options.map((option, index) => (
                        <motion.button
                          key={option}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          onClick={() => handleQuizAnswer(option)}
                          className="p-4 text-left rounded-lg border-2 hover:border-primary hover:bg-primary/5 transition-all"
                        >
                          {option}
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  <Button
                    onClick={() => {
                      setCurrentQuestionIndex(0)
                      setQuizAnswers([])
                      setStep('photos')
                    }}
                    variant="outline"
                    className="w-full"
                  >
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Photos
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Analyzing Step */}
          {step === 'analyzing' && (
            <motion.div
              key="analyzing"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
            >
              <Card className="border-2">
                <CardContent className="py-16 text-center space-y-6">
                  <div className="mx-auto w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
                    <Loader2 className="h-10 w-10 text-primary animate-spin" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold">Analyzing Your Features</h3>
                    <p className="text-muted-foreground">
                      Our AI is processing your photos and quiz responses
                    </p>
                  </div>

                  <div className="max-w-md mx-auto space-y-3 text-sm text-muted-foreground">
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.5 }}
                      className="flex items-center space-x-2"
                    >
                      <Check className="h-4 w-4 text-green-500" />
                      <span>Analyzing skin undertones...</span>
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 1 }}
                      className="flex items-center space-x-2"
                    >
                      <Check className="h-4 w-4 text-green-500" />
                      <span>Detecting eye color depth...</span>
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 1.5 }}
                      className="flex items-center space-x-2"
                    >
                      <Check className="h-4 w-4 text-green-500" />
                      <span>Evaluating natural contrast levels...</span>
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 2 }}
                      className="flex items-center space-x-2"
                    >
                      <Check className="h-4 w-4 text-green-500" />
                      <span>Generating your personalized palette...</span>
                    </motion.div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
