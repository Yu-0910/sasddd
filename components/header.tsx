"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu"

function rangeDesc(start: number, end: number) {
  const years: number[] = []
  for (let y = start; y >= end; y--) years.push(y)
  return years
}

export default function Header() {
  const years = rangeDesc(2024, 1950)

  return (
    <header className="w-full border-b bg-background">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-xl font-bold">
          ShortStop
        </Link>

        <div className="flex items-center gap-3">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">年度を選択</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>年度</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/">最新</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/2025">2025年</Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>2024年～1950年</DropdownMenuSubTrigger>
                <DropdownMenuSubContent className="max-h-80 w-48 overflow-y-auto">
                  {years.map((y) => (
                    <DropdownMenuItem key={y} asChild>
                      <Link href={`/${y}`}>{y}年</Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuSubContent>
              </DropdownMenuSub>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}
