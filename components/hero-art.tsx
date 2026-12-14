import Image from "next/image"
import { withBasePath } from "@/lib/site"

export function HeroArt({ onOpenPhoto }: { onOpenPhoto: () => void }) {
  return (
    <div className="hero-art relative mx-auto w-full max-w-[34rem] px-7 py-8 sm:px-12 sm:py-12">
      <span aria-hidden="true" className="hero-art-type hero-parallax-back">AI / PRODUCT</span>
      <span aria-hidden="true" className="hero-panel hero-panel-back hero-parallax-mid" />
      <span aria-hidden="true" className="hero-panel hero-panel-front hero-parallax-mid" />
      <span aria-hidden="true" className="hero-panel hero-panel-third hero-parallax-mid" />
      <svg aria-hidden="true" className="hero-art-lines pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 560 650" fill="none">
        <path d="M16 500 C95 455 125 540 205 496 S390 450 548 510" stroke="var(--platinum)" opacity=".3" />
        <path d="M25 525 C100 480 135 555 212 518 S400 475 540 530" stroke="var(--lavender)" opacity=".35" />
        <circle cx="50" cy="490" r="3" fill="var(--lavender)" />
        <circle cx="518" cy="506" r="3" fill="var(--platinum)" />
      </svg>
      <button type="button" onClick={onOpenPhoto} aria-label="Open larger profile photo" className="hero-portrait hero-parallax-front relative z-10 block w-full cursor-pointer overflow-hidden rounded-[2rem] border border-platinum/65 bg-espresso shadow-[0_24px_65px_rgba(20,12,24,.35)]">
        <Image src={withBasePath("/images/professional-business-portrait.webp")} alt="Manali Rathod in a black blazer and top" width={1003} height={1254} sizes="(max-width: 640px) 80vw, (max-width: 1024px) 440px, 480px" preload className="aspect-4/5 w-full object-cover" />
      </button>
    </div>
  )
}
