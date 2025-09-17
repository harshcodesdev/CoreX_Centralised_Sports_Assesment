'use client'

import { motion } from 'framer-motion'
import { 
  Activity, Play, Upload, Camera, CheckCircle, AlertCircle, 
  Clock, Users, Medal, ArrowLeft, Shield, Zap, Target, 
  FileVideo, RotateCcw, Eye, Download,
  Trophy
} from 'lucide-react'
import Link from 'next/link'
import { useState, useRef } from 'react'
import { useParams } from 'next/navigation'
import toast from 'react-hot-toast'
import { storage, generateMockStats, type AssessmentSession, type User } from '@/lib/utils'

const assessmentData = {
  'push-ups': {
    name: 'Push-ups',
    icon: Activity,
    color: 'bg-red-500',
    description: 'Upper body strength and endurance assessment',
    duration: '3-5 min',
    difficulty: 'Intermediate',
    participants: 1250,
    avgScore: 78,
    requirements: ['Flat surface', 'Proper form', 'Clear video angle'],
    instructions: [
      'Position yourself in a plank position with hands slightly wider than shoulders',
      'Keep your body straight from head to heels throughout the movement',
      'Lower your chest until it nearly touches the ground',
      'Push back up to the starting position with full arm extension',
      'Maintain consistent pace and proper form for accurate assessment'
    ],
    tips: [
      'Warm up with light stretching before starting',
      'Focus on quality over quantity for better scores',
      'Keep your core engaged throughout the exercise',
      'Breathe consistently - exhale on the push up'
    ]
  }
  // Add other assessment types as needed
}

export default function AssessmentDetailPage() {
  const params = useParams()
  const assessmentId = params.id as string
  const assessment = assessmentData[assessmentId as keyof typeof assessmentData] || assessmentData['push-ups']
  
  const [currentStep, setCurrentStep] = useState<'info' | 'upload' | 'processing' | 'results'>('info')
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [processingProgress, setProcessingProgress] = useState(0)
  const [sessionResults, setSessionResults] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(false)
  
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      // Validate file type
      if (!file.type.startsWith('video/')) {
        toast.error('Please select a valid video file')
        return
      }
      
      // Validate file size (max 100MB)
      if (file.size > 100 * 1024 * 1024) {
        toast.error('File size must be less than 100MB')
        return
      }
      
      setUploadedFile(file)
      toast.success('Video file selected successfully!')
    }
  }

  const startProcessing = async () => {
    if (!uploadedFile) return
    
    setCurrentStep('processing')
    setIsLoading(true)
    setProcessingProgress(0)
    
    // Create session record
    const currentUser = storage.get<User>('currentUser')
    const session: AssessmentSession = {
      id: Date.now().toString(),
      userId: currentUser?.id || 'unknown',
      assessmentType: assessmentId,
      status: 'processing',
      createdAt: new Date().toISOString()
    }
    
    // Save session
    const sessions = storage.get<AssessmentSession[]>('userSessions') || []
    sessions.push(session)
    storage.set('userSessions', sessions)
    
    // Simulate processing steps
    const steps = [
      { message: 'Uploading video to secure server...', duration: 1000 },
      { message: 'Extracting frames for analysis...', duration: 1500 },
      { message: 'Running AI pose detection...', duration: 2000 },
      { message: 'Analyzing movement patterns...', duration: 1800 },
      { message: 'Calculating performance metrics...', duration: 1200 },
      { message: 'Generating personalized feedback...', duration: 1000 },
      { message: 'Checking for form violations...', duration: 800 },
      { message: 'Encrypting and storing results...', duration: 700 }
    ]
    
    let progress = 0
    for (const step of steps) {
      toast.success(step.message, { duration: step.duration })
      await new Promise(resolve => setTimeout(resolve, step.duration))
      progress += 100 / steps.length
      setProcessingProgress(Math.min(progress, 100))
    }
    
    // Generate mock results
    const stats = generateMockStats(assessmentId)
    const completedSession = {
      ...session,
      status: 'completed' as const,
      stats,
      completedAt: new Date().toISOString()
    }
    
    // Update session
    const updatedSessions = sessions.map(s => s.id === session.id ? completedSession : s)
    storage.set('userSessions', updatedSessions)
    
    setSessionResults(stats)
    setCurrentStep('results')
    setIsLoading(false)
    
    toast.success('Assessment completed successfully!')
  }

  const resetAssessment = () => {
    setCurrentStep('info')
    setUploadedFile(null)
    setProcessingProgress(0)
    setSessionResults(null)
    setIsLoading(false)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  return (
    <div className="flex-1 px-6 py-6 space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex items-center space-x-4"
      >
        <Link href="/dashboard/assessments">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="p-3 bg-surface hover:bg-surface-dark rounded-xl transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </motion.button>
        </Link>
        
        <div className="flex items-center space-x-3">
          <div className={`w-12 h-12 ${assessment.color} rounded-xl flex items-center justify-center`}>
            <assessment.icon className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground">{assessment.name}</h1>
            <p className="text-muted">{assessment.description}</p>
          </div>
        </div>
      </motion.div>

      {/* Progress Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="flex items-center justify-center space-x-2"
      >
        {['info', 'upload', 'processing', 'results'].map((step, index) => (
          <div key={step} className="flex items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-colors ${
              currentStep === step ? 'bg-primary text-white' :
              ['info', 'upload', 'processing', 'results'].indexOf(currentStep) > index ? 'bg-primary text-white' :
              'bg-surface text-muted'
            }`}>
              {['info', 'upload', 'processing', 'results'].indexOf(currentStep) > index ? (
                <CheckCircle className="w-4 h-4" />
              ) : (
                index + 1
              )}
            </div>
            {index < 3 && (
              <div className={`w-8 h-0.5 mx-2 transition-colors ${
                ['info', 'upload', 'processing', 'results'].indexOf(currentStep) > index ? 'bg-primary' : 'bg-border'
              }`} />
            )}
          </div>
        ))}
      </motion.div>

      {/* Content based on current step */}
      {currentStep === 'info' && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          {/* Assessment Info */}
          <div className="bg-card border border-border rounded-2xl p-6 space-y-4">
            <h3 className="text-lg font-semibold text-foreground">Assessment Details</h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center space-x-3">
                <Clock className="w-5 h-5 text-primary" />
                <div>
                  <div className="font-medium text-foreground">{assessment.duration}</div>
                  <div className="text-sm text-muted">Duration</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Users className="w-5 h-5 text-primary" />
                <div>
                  <div className="font-medium text-foreground">{assessment.participants.toLocaleString()}</div>
                  <div className="text-sm text-muted">Participants</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Medal className="w-5 h-5 text-primary" />
                <div>
                  <div className="font-medium text-foreground">{assessment.avgScore}%</div>
                  <div className="text-sm text-muted">Avg Score</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Target className="w-5 h-5 text-primary" />
                <div>
                  <div className="font-medium text-foreground">{assessment.difficulty}</div>
                  <div className="text-sm text-muted">Difficulty</div>
                </div>
              </div>
            </div>
          </div>

          {/* Requirements */}
          <div className="bg-card border border-border rounded-2xl p-6 space-y-4">
            <h3 className="text-lg font-semibold text-foreground">Requirements</h3>
            <div className="space-y-2">
              {assessment.requirements.map((req, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-primary" />
                  <span className="text-foreground">{req}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Instructions */}
          <div className="bg-card border border-border rounded-2xl p-6 space-y-4">
            <h3 className="text-lg font-semibold text-foreground">Instructions</h3>
            <div className="space-y-3">
              {assessment.instructions.map((instruction, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-sm font-semibold flex-shrink-0 mt-0.5">
                    {index + 1}
                  </div>
                  <p className="text-foreground leading-relaxed">{instruction}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Tips */}
          <div className="bg-primary-50 border border-primary/20 rounded-2xl p-6 space-y-4">
            <h3 className="text-lg font-semibold text-primary-dark flex items-center gap-2">
              <Zap className="w-5 h-5" />
              Pro Tips
            </h3>
            <div className="space-y-2">
              {assessment.tips.map((tip, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                  <p className="text-primary-dark/90 leading-relaxed">{tip}</p>
                </div>
              ))}
            </div>
          </div>

          <motion.button
            onClick={() => setCurrentStep('upload')}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full bg-primary hover:bg-primary-dark text-white font-semibold py-4 px-6 rounded-2xl flex items-center justify-center gap-2 transition-all duration-200"
          >
            Start Assessment
            <Play className="w-5 h-5" />
          </motion.button>
        </motion.div>
      )}

      {currentStep === 'upload' && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          {/* Upload Area */}
          <div className="bg-card border border-border rounded-2xl p-8">
            <div className="text-center space-y-6">
              <div className="w-20 h-20 bg-primary-50 rounded-2xl flex items-center justify-center mx-auto">
                {uploadedFile ? (
                  <CheckCircle className="w-10 h-10 text-primary" />
                ) : (
                  <Upload className="w-10 h-10 text-primary" />
                )}
              </div>
              
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {uploadedFile ? 'Video Selected' : 'Upload Your Video'}
                </h3>
                {uploadedFile ? (
                  <div className="space-y-2">
                    <p className="text-muted">File: {uploadedFile.name}</p>
                    <p className="text-muted">Size: {(uploadedFile.size / (1024 * 1024)).toFixed(2)} MB</p>
                  </div>
                ) : (
                  <p className="text-muted">Select a video file of your assessment performance</p>
                )}
              </div>
              
              <input
                ref={fileInputRef}
                type="file"
                accept="video/*"
                onChange={handleFileSelect}
                className="hidden"
              />
              
              <div className="flex gap-3">
                <motion.button
                  onClick={() => fileInputRef.current?.click()}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex-1 bg-surface hover:bg-surface-dark text-foreground font-semibold py-3 px-6 rounded-2xl flex items-center justify-center gap-2 transition-colors"
                >
                  <FileVideo className="w-5 h-5" />
                  {uploadedFile ? 'Change Video' : 'Select Video'}
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex-1 bg-primary-50 hover:bg-primary-100 text-primary font-semibold py-3 px-6 rounded-2xl flex items-center justify-center gap-2 transition-colors"
                >
                  <Camera className="w-5 h-5" />
                  Record Now
                </motion.button>
              </div>
            </div>
          </div>

          {/* Video Requirements */}
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6">
            <div className="flex items-start space-x-3">
              <AlertCircle className="w-6 h-6 text-amber-600 mt-1" />
              <div className="space-y-2">
                <h4 className="font-semibold text-amber-800">Video Requirements</h4>
                <ul className="text-sm text-amber-700 space-y-1">
                  <li>• Record in landscape orientation for better analysis</li>
                  <li>• Ensure good lighting and clear visibility</li>
                  <li>• Keep the camera stable throughout recording</li>
                  <li>• Include your full body in the frame</li>
                  <li>• Maximum file size: 100MB</li>
                </ul>
              </div>
            </div>
          </div>

          {uploadedFile && (
            <motion.button
              onClick={startProcessing}
              disabled={isLoading}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-primary hover:bg-primary-dark text-white font-semibold py-4 px-6 rounded-2xl flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  Start Analysis
                  <Zap className="w-5 h-5" />
                </>
              )}
            </motion.button>
          )}
        </motion.div>
      )}

      {currentStep === 'processing' && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6 text-center"
        >
          <div className="w-24 h-24 bg-primary-50 rounded-full flex items-center justify-center mx-auto">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
          
          <div>
            <h3 className="text-2xl font-semibold text-foreground mb-2">Analyzing Your Performance</h3>
            <p className="text-muted">Our AI is processing your video and analyzing your form...</p>
          </div>

          <div className="bg-card border border-border rounded-2xl p-6">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-foreground font-medium">Progress</span>
                <span className="text-primary font-semibold">{Math.round(processingProgress)}%</span>
              </div>
              <div className="w-full bg-surface rounded-full h-3">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${processingProgress}%` }}
                  transition={{ duration: 0.5 }}
                  className="bg-gradient-to-r from-primary to-primary-light h-3 rounded-full"
                />
              </div>
            </div>
          </div>

          <div className="bg-primary-50 border border-primary/20 rounded-2xl p-6">
            <div className="space-y-3 text-sm text-primary-dark">
              <p className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-primary" />
                Video uploaded securely to SAI servers
              </p>
              <p className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-primary" />
                AI pose detection and movement analysis
              </p>
              <p className="flex items-center gap-2">
                <span className="w-4 h-4 border border-primary border-t-transparent rounded-full animate-spin inline-block" />
                Generating personalized feedback and scores...
              </p>
            </div>
          </div>
        </motion.div>
      )}

      {currentStep === 'results' && sessionResults && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          {/* Results Header */}
          <div className="text-center space-y-4">
            <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto">
              <Trophy className="w-10 h-10 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-foreground">Assessment Complete!</h3>
              <p className="text-muted">Here's your performance analysis</p>
            </div>
          </div>

          {/* Overall Score */}
          <div className="bg-gradient-to-r from-primary to-primary-dark rounded-2xl p-6 text-white text-center">
            <div className="text-4xl font-bold mb-2">{sessionResults.overall_score}%</div>
            <div className="text-primary-100">Overall Performance Score</div>
          </div>

          {/* Detailed Scores */}
          <div className="grid grid-cols-1 gap-4">
            <div className="bg-card border border-border rounded-2xl p-4">
              <div className="flex justify-between items-center">
                <span className="text-foreground font-medium">Form Score</span>
                <span className="text-primary font-bold">{sessionResults.form_score}%</span>
              </div>
              <div className="w-full bg-surface rounded-full h-2 mt-2">
                <div 
                  className="bg-primary h-2 rounded-full"
                  style={{ width: `${sessionResults.form_score}%` }}
                />
              </div>
            </div>

            <div className="bg-card border border-border rounded-2xl p-4">
              <div className="flex justify-between items-center">
                <span className="text-foreground font-medium">Speed Score</span>
                <span className="text-blue-600 font-bold">{sessionResults.speed_score}%</span>
              </div>
              <div className="w-full bg-surface rounded-full h-2 mt-2">
                <div 
                  className="bg-blue-500 h-2 rounded-full"
                  style={{ width: `${sessionResults.speed_score}%` }}
                />
              </div>
            </div>

            <div className="bg-card border border-border rounded-2xl p-4">
              <div className="flex justify-between items-center">
                <span className="text-foreground font-medium">Endurance Score</span>
                <span className="text-amber-600 font-bold">{sessionResults.endurance_score}%</span>
              </div>
              <div className="w-full bg-surface rounded-full h-2 mt-2">
                <div 
                  className="bg-amber-500 h-2 rounded-full"
                  style={{ width: `${sessionResults.endurance_score}%` }}
                />
              </div>
            </div>
          </div>

          {/* Reps Count (if applicable) */}
          {sessionResults.reps && (
            <div className="bg-card border border-border rounded-2xl p-6 text-center">
              <div className="text-3xl font-bold text-primary mb-2">{sessionResults.reps}</div>
              <div className="text-muted">Total Repetitions</div>
            </div>
          )}

          {/* Security Check */}
          <div className={`rounded-2xl p-4 border ${
            sessionResults.cheating_detected 
              ? 'bg-red-50 border-red-200' 
              : 'bg-green-50 border-green-200'
          }`}>
            <div className="flex items-center space-x-3">
              {sessionResults.cheating_detected ? (
                <AlertCircle className="w-6 h-6 text-red-600" />
              ) : (
                <Shield className="w-6 h-6 text-green-600" />
              )}
              <div>
                <h4 className={`font-semibold ${
                  sessionResults.cheating_detected ? 'text-red-800' : 'text-green-800'
                }`}>
                  {sessionResults.cheating_detected ? 'Form Issues Detected' : 'No Cheating Detected'}
                </h4>
                <p className={`text-sm ${
                  sessionResults.cheating_detected ? 'text-red-700' : 'text-green-700'
                }`}>
                  {sessionResults.cheating_detected 
                    ? 'Some form violations were detected. Review feedback for improvement.'
                    : 'Video verified as legitimate assessment. Results submitted to SAI database.'
                  }
                </p>
              </div>
            </div>
          </div>

          {/* Feedback */}
          <div className="bg-card border border-border rounded-2xl p-6 space-y-4">
            <h4 className="font-semibold text-foreground">AI Feedback</h4>
            <div className="space-y-2">
              {sessionResults.feedback.map((feedback: string, index: number) => (
                <div key={index} className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-primary mt-0.5" />
                  <p className="text-foreground leading-relaxed">{feedback}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Improvements */}
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 space-y-4">
            <h4 className="font-semibold text-amber-800">Areas for Improvement</h4>
            <div className="space-y-2">
              {sessionResults.improvements.map((improvement: string, index: number) => (
                <div key={index} className="flex items-start space-x-3">
                  <Target className="w-5 h-5 text-amber-600 mt-0.5" />
                  <p className="text-amber-700 leading-relaxed">{improvement}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="grid grid-cols-2 gap-3">
            <motion.button
              onClick={resetAssessment}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-surface hover:bg-surface-dark text-foreground font-semibold py-4 px-6 rounded-2xl flex items-center justify-center gap-2 transition-colors"
            >
              <RotateCcw className="w-5 h-5" />
              Try Again
            </motion.button>
            
            <Link href="/dashboard/progress">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-primary hover:bg-primary-dark text-white font-semibold py-4 px-6 rounded-2xl flex items-center justify-center gap-2 transition-colors"
              >
                <Eye className="w-5 h-5" />
                View Progress
              </motion.button>
            </Link>
          </div>
        </motion.div>
      )}
    </div>
  )
}
