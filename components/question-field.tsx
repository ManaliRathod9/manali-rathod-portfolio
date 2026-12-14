"use client"

import { useEffect, useRef, useState, type CSSProperties } from "react"
import { Plus } from "lucide-react"

const questions = [
  {
    question: "What do people keep repeating?",
    observation: "Repetition can point to a need that has not found a better path.",
    duration: "25s",
    delay: "-3s",
  },
  {
    question: "Where does trust break?",
    observation: "The moment someone double-checks a result is worth understanding.",
    duration: "29s",
    delay: "-18s",
  },
  {
    question: "What gets copied by hand?",
    observation: "Manual work is a clue. It shows where the process still resists a better answer.",
    duration: "27s",
    delay: "-12s",
  },
  {
    question: "What takes three tools?",
    observation: "A chain of tools can hide the task someone actually wants to finish.",
    duration: "31s",
    delay: "-22s",
  },
  {
    question: "What has become normal but should not be?",
    observation: "Familiar friction can be easy to stop noticing.",
    duration: "33s",
    delay: "-8s",
  },
] as const

const prompts = [
  "Who experiences this most?",
  "What workaround exists today?",
  "Why has it remained unsolved?",
] as const

export function QuestionField() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const fieldRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const field = fieldRef.current
    if (!field) return
    let frame = 0
    const update = () => {
      frame = 0
      const rect = field.getBoundingClientRect()
      const progress = Math.max(0, Math.min(1, (window.innerHeight * 0.7 - rect.top) / (rect.height + window.innerHeight * 0.2)))
      field.style.setProperty("--learning-progress", progress.toFixed(3))
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", schedule)
    return () => {
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", schedule)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <section ref={fieldRef} aria-labelledby="questions-heading" className="question-field relative mx-auto max-w-[1280px] px-5 pb-28 sm:px-6 lg:px-8 lg:pb-36">
      <div className="flex items-center gap-4 border-t border-platinum/20 pt-7">
        <h2 id="questions-heading" className="label-mono text-lavender">QUESTIONS I KEEP RETURNING TO</h2>
        <span aria-hidden="true" className="metal-rule flex-1 opacity-35" />
        <span className="label-mono text-platinum/55">01 - 05</span>
      </div>

      <div aria-hidden="true" className="gravity-focus pointer-events-none absolute inset-y-20 left-[67%] hidden w-px lg:block" />
      <ol className="relative mt-12 space-y-5 sm:space-y-6 lg:mt-16 lg:space-y-8 lg:pr-24">
        {questions.map((item, index) => {
          const isOpen = openIndex === index
          const noteId = `question-note-${index}`
          return (
            <li
              key={item.question}
              className={`question-ribbon relative ${isOpen ? "is-open" : ""}`}
              style={{ "--ribbon-duration": item.duration, "--ribbon-delay": item.delay } as CSSProperties}
            >
              <div className="question-ribbon-surface relative border-y border-platinum/15 bg-platinum/[.045] px-4 py-5 sm:px-6 sm:py-6 lg:px-8">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={noteId}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="group flex w-full items-center justify-between gap-4 rounded-md text-left text-ivory"
                >
                  <span className="text-[clamp(1.2rem,2.3vw,2.1rem)] font-semibold leading-tight tracking-[-.025em]">{item.question}</span>
                  <Plus aria-hidden="true" className={`size-5 shrink-0 text-lavender transition-transform ${isOpen ? "rotate-45" : "group-hover:rotate-45"}`} />
                </button>
                <p className="question-observation mt-2 max-w-[38rem] text-sm leading-relaxed text-platinum/85 sm:text-base">{item.observation}</p>
                <div id={noteId} hidden={!isOpen} className="question-note mt-5 border-l border-lavender/55 pl-4 text-sm text-platinum/85 sm:text-base">
                    <p className="label-mono mb-3 text-lavender">A NOTE TO EXPLORE</p>
                    <ul className="space-y-2">
                      {prompts.map((prompt) => <li key={prompt}>{prompt}</li>)}
                    </ul>
                </div>
              </div>
            </li>
          )
        })}
      </ol>

      <aside aria-label="Idea maturity, from noticing toward learning" className="learning-indicator pointer-events-none absolute right-7 top-1/4 hidden h-[24rem] flex-col items-center justify-between text-[.625rem] font-semibold tracking-[.16em] text-platinum/65 lg:flex">
        <span>NOTICING</span>
        <span>TESTING</span>
        <span>LEARNING</span>
        <span aria-hidden="true" className="learning-rail absolute left-1/2 top-7 bottom-7 w-px -translate-x-1/2 bg-platinum/25" />
        <span aria-hidden="true" className="learning-marker absolute left-1/2 top-7 size-2 -translate-x-1/2 rounded-full bg-orange shadow-[0_0_12px_rgba(204,132,93,.5)]" />
      </aside>
    </section>
  )
}
