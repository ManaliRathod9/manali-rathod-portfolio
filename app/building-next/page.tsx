import type { Metadata } from "next"
import { BuildingNext } from "@/components/building-next"

export const metadata: Metadata = {
  title: "Building Next - Manali Rathod",
  description: "Questions with gravity: the problems and patterns Manali Rathod is curious about exploring next.",
}

export default function BuildingNextPage() {
  return <BuildingNext />
}
