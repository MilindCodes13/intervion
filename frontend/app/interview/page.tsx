"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

type Question = {
  id: number
  text: string
  type: "text" | "code"
}

type Answer = {
  questionId: number
  answer: string
}

const mockQuestions: Question[] = [
  { id: 1, text: "Tell me about yourself", type: "text" },
  { id: 2, text: "What are your strengths?", type: "text" },
  { id: 3, text: "Reverse a string in JavaScript", type: "code" },
]

export default function InterviewPage() {
  const [questions, setQuestions] = useState<Question[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState<Answer[]>([])
  const [currentAnswer, setCurrentAnswer] = useState("")
  const [mode, setMode] = useState<"text" | "voice">("text")
  const [time, setTime] = useState(600) // 10 min

  const currentQuestion = questions[currentIndex]

  // Load questions
  useEffect(() => {
    setQuestions(mockQuestions)
  }, [])

  // Timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTime((prev) => (prev > 0 ? prev - 1 : 0))
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  // Save answer
  const handleNext = () => {
    if (!currentQuestion) return

    const updatedAnswers = [
      ...answers,
      { questionId: currentQuestion.id, answer: currentAnswer },
    ]

    setAnswers(updatedAnswers)
    setCurrentAnswer("")

    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1)
    } else {
      console.log("Interview Finished", updatedAnswers)
      // TODO: redirect to /feedback
    }
  }

  // Format timer
  const formatTime = (t: number) => {
    const min = Math.floor(t / 60)
    const sec = t % 60
    return `${min}:${sec.toString().padStart(2, "0")}`
  }

  return (
    <div className="min-h-screen bg-[#0b0f1f] text-white p-6">
      
      {/* TOP BAR */}
      <div className="flex justify-between items-center mb-6 
        bg-white/5 border border-white/10 backdrop-blur-xl 
        rounded-xl px-6 py-3">

        <div>⏳ {formatTime(time)}</div>

        <button className="text-sm text-red-400 hover:opacity-80">
          End Interview
        </button>
      </div>

      {/* MAIN GRID */}
      <div className="grid grid-cols-2 gap-6 h-[75vh]">

        {/* LEFT - QUESTION */}
        <div className="bg-white/5 border border-white/10 backdrop-blur-xl 
          rounded-2xl p-6 flex flex-col justify-between">

          <div>
            <div className="text-sm text-white/60 mb-2">
              Question {currentIndex + 1} / {questions.length}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentQuestion?.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="text-xl font-medium"
              >
                {currentQuestion?.text}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* MODE TOGGLE */}
          <div className="flex gap-3 mt-6">
            <button
              onClick={() => setMode("text")}
              className={`px-4 py-2 rounded-lg border ${
                mode === "text"
                  ? "bg-white/10 border-white/20"
                  : "border-white/10"
              }`}
            >
              Text
            </button>

            <button
              onClick={() => setMode("voice")}
              className={`px-4 py-2 rounded-lg border ${
                mode === "voice"
                  ? "bg-white/10 border-white/20"
                  : "border-white/10"
              }`}
            >
              Voice
            </button>
          </div>
        </div>

        {/* RIGHT - ANSWER */}
        <div className="bg-white/5 border border-white/10 backdrop-blur-xl 
          rounded-2xl p-6 flex flex-col">

          {mode === "text" && (
            <textarea
              value={currentAnswer}
              onChange={(e) => setCurrentAnswer(e.target.value)}
              placeholder="Type your answer here..."
              className="flex-1 bg-transparent outline-none resize-none text-white placeholder-white/40"
            />
          )}

          {mode === "voice" && (
            <div className="flex flex-col items-center justify-center flex-1 gap-4">
              
              <div className="w-20 h-20 rounded-full bg-gradient-to-r 
                from-purple-500 to-blue-500 flex items-center justify-center 
                animate-pulse">
                🎤
              </div>

              <div className="text-white/60">
                Listening...
              </div>

              {/* transcript (future) */}
              <div className="text-sm text-white/40">
                Voice transcript will appear here
              </div>
            </div>
          )}

          {/* CODE MODE (auto if question type = code) */}
          {currentQuestion?.type === "code" && mode === "text" && (
            <textarea
              value={currentAnswer}
              onChange={(e) => setCurrentAnswer(e.target.value)}
              placeholder="// Write your code here..."
              className="flex-1 bg-transparent outline-none resize-none font-mono text-sm"
            />
          )}
        </div>
      </div>

      {/* BOTTOM CONTROLS */}
      <div className="mt-6 flex justify-between items-center">

        <button className="text-white/50 hover:text-white">
          Skip
        </button>

        <button
          onClick={handleNext}
          className="px-6 py-3 rounded-xl 
          bg-gradient-to-r from-purple-500 to-blue-500 
          hover:scale-105 transition"
        >
          {currentIndex === questions.length - 1
            ? "Finish"
            : "Next Question"}
        </button>
      </div>
    </div>
  )
}