"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, FileDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { GithubIcon, LinkedinIcon } from "@/components/icons"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { cn } from "@/lib/utils"
import { siteConfig } from "@/lib/site"

const sectionIds = ["experience", "projects", "skills", "education", "about", "contact"]

function useActiveSection(isHome: boolean) {
  const [activeId, setActiveId] = useState("")

  useEffect(() => {
    if (!isHome) return

    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el))

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id)
        }
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [isHome])

  return activeId
}

export function Navbar() {
  const currentPathname = usePathname()
  const pathname = currentPathname === "/" ? "/" : currentPathname.replace(/\/$/, "")
  const isHome = pathname === "/"
  // Controlled so menu items can stay plain links (not button-role close controls) and still close it.
  const [menuOpen, setMenuOpen] = useState(false)
  const activeId = useActiveSection(isHome)
  const navRef = useRef<HTMLElement>(null)
  const [thread, setThread] = useState({ left: 0, width: 0 })

  // Off the homepage, section links are cross-page, so they use <Link> (client-side,
  // prefetched) instead of reloading the whole site; on it they stay in-page anchors.
  const section = (key: string, label: string) => ({
    key,
    label,
    href: isHome ? `#${key}` : `/#${key}`,
    route: !isHome,
    isActive: isHome && activeId === key,
  })

  const links = [
    section("experience", "Experience"),
    section("projects", "Projects"),
    { key: "building-next", label: "Building Next", href: "/building-next", route: true, isActive: pathname === "/building-next" },
    section("skills", "Skills"),
    section("about", "About"),
    { key: "life", label: "Life", href: "/life", route: true, isActive: pathname === "/life" },
    section("contact", "Contact"),
  ]

  useEffect(() => {
    const nav = navRef.current
    if (!nav) return
    const update = () => {
      const activeKey = isHome ? activeId : pathname === "/life" ? "life" : pathname === "/building-next" ? "building-next" : ""
      const active = nav.querySelector<HTMLElement>(`[data-nav-key="${activeKey}"]`)
      if (!active) {
        setThread({ left: 0, width: 0 })
        return
      }
      const navBox = nav.getBoundingClientRect()
      const box = active.getBoundingClientRect()
      setThread({ left: box.left - navBox.left, width: box.width })
    }
    update()
    const observer = new ResizeObserver(update)
    observer.observe(nav)
    return () => observer.disconnect()
  }, [activeId, isHome, pathname])

  const LogoTag = isHome ? "a" : Link

  return (
    <header className="on-dark sticky top-0 z-50 border-b border-platinum/15 bg-[#24170f]/80 backdrop-blur-md">
      <div className="mx-auto flex h-15 max-w-[1280px] items-center justify-between gap-4 px-5 sm:px-6 lg:h-19 lg:px-8">
        <LogoTag
          href={isHome ? "#top" : "/"}
          aria-label={`${siteConfig.name} - Home`}
          className="logo-link flex items-center gap-2 rounded-lg py-1"
        >
          {/* Decorative: the link's aria-label already carries the name. */}
          <span aria-hidden className="logo-mark">
            <span className="logo-m">M</span>
            <span className="logo-r">R</span>
            <svg className="logo-underline" viewBox="0 0 48 10" fill="none">
              <path d="M2 3 Q23 12 44 3" pathLength="100" />
              <circle className="logo-data-point" r="2" />
            </svg>
          </span>
          <span className="font-heading text-[1.0625rem] font-bold tracking-tight text-ivory">
            {siteConfig.name}
          </span>
        </LogoTag>

        <nav ref={navRef} aria-label="Primary" className="relative hidden h-full items-center gap-0.5 pb-3 lg:flex">
          {links.map((link) => {
            const LinkTag = link.route ? Link : "a"
            return (
              <LinkTag
                key={link.key}
                data-nav-key={link.key}
                href={link.href}
                aria-current={link.isActive ? "page" : undefined}
                className={cn(
                  "relative rounded-md px-2 py-2 text-[0.8125rem] font-medium tracking-wide transition-colors duration-200 xl:px-3 xl:text-[0.875rem]",
                  link.isActive
                    ? "text-lavender"
                    : "text-platinum/80 hover:text-lavender"
                )}
              >
                {link.label}
              </LinkTag>
            )
          })}
          <span aria-hidden="true" className="pointer-events-none absolute right-2 bottom-5 left-2 h-px bg-lavender/25" />
          <span aria-hidden="true" className="threadline-active pointer-events-none absolute bottom-5 h-px bg-lavender" style={{ left: thread.left, width: thread.width, opacity: thread.width ? 1 : 0 }} />
          {pathname === "/building-next" && <span aria-hidden="true" className="threadline-curve pointer-events-none absolute bottom-1 text-center" style={{ left: thread.left, width: thread.width }}><svg className="mx-auto h-3 w-full" viewBox="0 0 100 12" preserveAspectRatio="none"><path d="M0 1 Q50 11 100 1" fill="none" stroke="var(--lavender)" strokeWidth="1"/><circle cx="50" cy="8" r="2.2" fill="var(--orange)"/></svg><span className="block text-[8px] leading-none tracking-wide text-platinum/65">still noticing</span></span>}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Button
            variant="ghost"
            size="icon-sm"
            nativeButton={false}
            className="text-platinum/80 hover:bg-lavender/10 hover:text-lavender"
            render={
              <a href={siteConfig.social.github} target="_blank" rel="noreferrer" aria-label="GitHub profile">
                <GithubIcon className="size-5" />
              </a>
            }
          />
          <Button
            variant="ghost"
            size="icon-sm"
            nativeButton={false}
            className="text-platinum/80 hover:bg-lavender/10 hover:text-lavender"
            render={
              <a href={siteConfig.social.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile">
                <LinkedinIcon className="size-5" />
              </a>
            }
          />
          <span aria-hidden className="mx-1 h-5 w-px bg-platinum/20" />
          <Button
            variant="contrast"
            size="sm"
            nativeButton={false}
            className="h-9"
            render={
              <a href={siteConfig.resumeHref} target="_blank" rel="noreferrer">
                <FileDown />
                Resume
              </a>
            }
          />
        </div>

        <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
          <SheetTrigger
            render={
              <Button
                variant="secondary"
                size="icon-sm"
                aria-label="Open navigation menu"
                className="lg:hidden"
              />
            }
          >
            <Menu className="size-5" />
          </SheetTrigger>
          <SheetContent side="right" className="w-[min(20rem,86vw)] p-0">
            <SheetHeader className="border-b border-hairline px-5 py-4">
              <SheetTitle>{siteConfig.name}</SheetTitle>
            </SheetHeader>
            <nav aria-label="Mobile" className="flex flex-col gap-0.5 p-3">
              {links.map((link) => {
                const LinkTag = link.route ? Link : "a"
                return (
                  <LinkTag
                    key={link.key}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={cn(
                      "rounded-lg px-3 py-3 font-sans text-base font-semibold transition-colors",
                      link.isActive
                        ? "bg-brand/10 text-brand"
                        : "text-ink hover:bg-ink/[0.05]"
                    )}
                  >
                    {link.label}
                  </LinkTag>
                )
              })}
            </nav>
            <div className="mt-auto flex flex-col gap-2 border-t border-hairline p-4">
              <Button
                variant="secondary"
                nativeButton={false}
                render={
                  <a href={siteConfig.social.github} target="_blank" rel="noreferrer">
                    <GithubIcon />
                    GitHub
                  </a>
                }
              />
              <Button
                variant="secondary"
                nativeButton={false}
                render={
                  <a href={siteConfig.social.linkedin} target="_blank" rel="noreferrer">
                    <LinkedinIcon />
                    LinkedIn
                  </a>
                }
              />
              <Button
                nativeButton={false}
                render={
                  <a href={siteConfig.resumeHref} target="_blank" rel="noreferrer">
                    <FileDown />
                    Download Resume
                  </a>
                }
              />
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
