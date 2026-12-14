import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { QuestionField } from "@/components/question-field"

export function BuildingNext() {
  return (
    <div className="building-next-page grain on-dark relative overflow-hidden bg-espresso text-ivory">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <span className="absolute -left-32 top-32 size-80 rounded-full bg-lavender/5 blur-3xl" />
      </div>
      <section className="relative mx-auto max-w-[1280px] px-5 pb-12 pt-16 sm:px-6 sm:pb-16 sm:pt-20 lg:px-8 lg:pb-20 lg:pt-24">
        <p className="label-mono text-lavender">BUILDING NEXT / QUESTIONS WITH GRAVITY</p>
        <div className="mt-8 grid items-end gap-9 lg:grid-cols-[minmax(0,1.45fr)_minmax(18rem,.55fr)] lg:gap-14">
          <h1 className="max-w-[58rem] text-[clamp(2.75rem,5.8vw,5.75rem)] font-extrabold leading-[1.04] tracking-[-.045em] text-ivory">
            I don’t want an idea that only <span className="accent-serif text-lavender-glow inline-block whitespace-nowrap italic font-normal">sounds good</span> in a room.
          </h1>
          <div className="lg:pb-2">
            <p className="max-w-md text-lg leading-relaxed text-platinum/85 sm:text-xl">I want to find the question that keeps pulling people back because the problem is still there.</p>
            <Link href="/#contact" className="group mt-7 inline-flex items-center gap-2 rounded-lg border border-platinum/50 px-5 py-3 font-semibold text-ivory transition-colors hover:border-lavender hover:text-lavender">
              Bring me a stubborn problem <ArrowUpRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </section>
      <QuestionField />
    </div>
  )
}
