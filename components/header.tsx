"use client"

import Link from "next/link"
import { YearSelect } from "@/components/year-select"

export default function Header() {
  return (
    <header className="w-full border-b bg-background">
      <div className="mx-auto flex max-w-7xl items-center px-4 py-4">
        <div className="flex w-full flex-wrap items-center justify-between gap-4">
          <Link href="/" className="text-3xl font-black uppercase tracking-[0.3em] sm:text-4xl">
            ShortStop
          </Link>

          <YearSelect />
        </div>
      </div>
    </header>
  )
}
