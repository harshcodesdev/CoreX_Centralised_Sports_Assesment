'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, ArrowLeft, Target, Play, Trophy, Zap, CheckCircle, Smartphone } from 'lucide-react'
import Link from 'next/link'
import { useState, useEffect } from 'react'

const onboardingSteps = [
  {
    id: 1,
    title: 'Welcome to CoreX',
    subtitle: 'AI-Powered Sports Analysis',
    description: 'Transform your athletic performance with cutting-edge AI technology designed for Indian athletes.',
    illustration: (
      <div className="relative w-64 h-64 mx-auto">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/5 rounded-3xl" />
        <div className="absolute inset-4 bg-primary rounded-2xl flex items-center justify-center">
          <Target className="w-24 h-24 text-white" />
        </div>
        <div className="absolute -top-2 -right-2 w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center">
          <Zap className="w-4 h-4 text-white" />
        </div>
        <div className="absolute -bottom-2 -left-2 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
          <Trophy className="w-4 h-4 text-white" />
        </div>
      </div>
    ),
    features: ['Official SAI Partnership', 'AI-Powered Analysis', 'Secure & Private']
  },
  {
    id: 2,
    title: 'Record Your Performance',
    subtitle: 'Simple Video Upload',
    description: 'Just record your training session and upload it. Our AI analyzes your form, technique, and performance in real-time.',
    illustration: (
      <div className="relative w-64 h-64 mx-auto">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-blue-50 rounded-3xl" />
        <div className="absolute inset-8 bg-card border-2 border-border rounded-2xl flex items-center justify-center">
          <Smartphone className="w-16 h-16 text-primary" />
        </div>
        <div className="absolute top-6 right-6 w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
          <Play className="w-6 h-6 text-white" />
        </div>
        <div className="absolute bottom-6 left-6 w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center">
          <CheckCircle className="w-6 h-6 text-white" />
        </div>
        {/* Animated dots */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="flex space-x-1">
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse" style={{ animationDelay: '0.2s' }} />
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse" style={{ animationDelay: '0.4s' }} />
          </div>
        </div>
      </div>
    ),
    features: ['Video Analysis', 'Form Detection', 'Performance Metrics']
  },
  {
    id: 3,
    title: 'Get Instant Feedback',
    subtitle: 'AI-Generated Insights',
    description: 'Receive detailed performance analysis, personalized feedback, and improvement suggestions to enhance your training.',
    illustration: (
      <div className="relative w-64 h-64 mx-auto">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-100 to-amber-50 rounded-3xl" />
        <div className="absolute inset-6 bg-card border-2 border-border rounded-2xl p-4">
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Trophy className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1 bg-surface rounded-lg h-3" />
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center">
                <Target className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1 bg-surface rounded-lg h-3" />
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1 bg-surface rounded-lg h-3" />
            </div>
          </div>
        </div>
        <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
          <CheckCircle className="w-3 h-3 text-white" />
        </div>
      </div>
    ),
    features: ['Detailed Analytics', 'Improvement Tips', 'Progress Tracking']
  },
  {
    id: 4,
    title: 'Join SAI Network',
    subtitle: 'Connect with Excellence',
    description: 'Become part of India\'s premier sports ecosystem. Get discovered by SAI officials and unlock new opportunities.',
    illustration: (
      <div className="relative w-64 h-64 mx-auto">
        <div className="absolute inset-0 bg-gradient-to-br from-green-100 to-primary-50 rounded-3xl" />
        <div className="absolute inset-8 bg-primary rounded-2xl flex items-center justify-center">
          <div className="text-center text-white">
            <Trophy className="w-16 h-16 mx-auto mb-2" />
            <div className="text-sm font-bold">SAI</div>
            <div className="text-xs">Network</div>
          </div>
        </div>
        {/* Floating elements */}
        <div className="absolute top-4 left-4 w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center">
          <span className="text-white text-xs font-bold">#1</span>
        </div>
        <div className="absolute top-4 right-4 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
          <Target className="w-4 h-4 text-white" />
        </div>
        <div className="absolute bottom-4 left-4 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
          <CheckCircle className="w-4 h-4 text-white" />
        </div>
        <div className="absolute bottom-4 right-4 w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
          <Zap className="w-4 h-4 text-white" />
        </div>
      </div>
    ),
    features: ['Talent Discovery', 'Official Recognition', 'Career Opportunities']
  }
]

export default function Home() {
  const [currentStep, setCurrentStep] = useState(0)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const step = onboardingSteps[currentStep]
  const isLastStep = currentStep === onboardingSteps.length - 1
  const isFirstStep = currentStep === 0

  const nextStep = () => {
    if (currentStep < onboardingSteps.length - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  return (
    <div className="flex-1 bg-gradient-to-br from-primary-50 via-background to-primary-50/30 min-h-screen">
      <div className="flex flex-col h-full max-w-md mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Target className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-foreground">CoreX</span>
          </div>
          
          <Link href="/landing">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="text-sm text-muted hover:text-foreground transition-colors"
            >
              Skip Tour
            </motion.button>
          </Link>
        </div>

        {/* Progress Indicator */}
        <div className="px-6 mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-foreground">
              Step {currentStep + 1} of {onboardingSteps.length}
            </span>
            <span className="text-sm text-muted">
              {Math.round(((currentStep + 1) / onboardingSteps.length) * 100)}%
            </span>
          </div>
          <div className="w-full bg-surface rounded-full h-2">
            <motion.div
              className="bg-primary h-2 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${((currentStep + 1) / onboardingSteps.length) * 100}%` }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            />
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 px-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="space-y-8"
            >
              {/* Illustration */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="text-center"
              >
                {step.illustration}
              </motion.div>

              {/* Content */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="text-center space-y-6"
              >
                <div className="space-y-3">
                  <h1 className="text-3xl font-bold text-foreground leading-tight">
                    {step.title}
                  </h1>
                  <p className="text-lg font-semibold text-primary">
                    {step.subtitle}
                  </p>
                  <p className="text-muted leading-relaxed px-4">
                    {step.description}
                  </p>
                </div>

                {/* Features */}
                <div className="space-y-3">
                  {step.features.map((feature, index) => (
                    <motion.div
                      key={feature}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.6 + index * 0.1, duration: 0.4 }}
                      className="flex items-center space-x-3 bg-card border border-border rounded-2xl p-4"
                    >
                      <CheckCircle className="w-5 h-5 text-primary" />
                      <span className="font-medium text-foreground">{feature}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between space-x-4">
            <motion.button
              onClick={prevStep}
              disabled={isFirstStep}
              whileHover={{ scale: isFirstStep ? 1 : 1.02 }}
              whileTap={{ scale: isFirstStep ? 1 : 0.98 }}
              className={`flex-1 py-4 px-6 rounded-2xl font-semibold transition-all duration-200 ${
                isFirstStep 
                  ? 'bg-surface text-muted cursor-not-allowed' 
                  : 'bg-surface hover:bg-surface-dark text-foreground'
              }`}
            >
              <ArrowLeft className="w-5 h-5 mx-auto" />
            </motion.button>

            {isLastStep ? (
              <Link href="/onboarding" className="flex-[3]">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-primary hover:bg-primary-dark text-white font-semibold py-4 px-6 rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-primary/25 transition-all duration-200"
                >
                  Get Started
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </Link>
            ) : (
              <motion.button
                onClick={nextStep}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex-[3] bg-primary hover:bg-primary-dark text-white font-semibold py-4 px-6 rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-primary/25 transition-all duration-200"
              >
                Next
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            )}
          </div>

          {/* Skip to dashboard link */}
          <div className="text-center">
            <Link href="/dashboard">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="text-sm text-muted hover:text-foreground transition-colors"
              >
                Already have an account? Go to Dashboard
              </motion.button>
            </Link>
          </div>
        </div>

        {/* Step Indicators */}
        <div className="flex justify-center space-x-2 pb-6">
          {onboardingSteps.map((_, index) => (
            <motion.div
              key={index}
              className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                index === currentStep ? 'bg-primary' : 'bg-border'
              }`}
              whileHover={{ scale: 1.2 }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
