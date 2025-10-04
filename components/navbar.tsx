"use client"

import Link from "next/link"
import { useCart } from "@/hooks/use-cart"
import ModeToggle from "./mode-toggle"
import { Button } from "@/components/ui/button"

export default function Navbar() {
  const { itemsCount } = useCart()

  return (
    <header className="border-b border-border bg-background">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-lg font-semibold text-foreground">
          Store
        </Link>
        <div className="flex items-center gap-2">
          <Link href="/products" className="text-sm text-foreground hover:underline">
            Products
          </Link>
          <Link href="/cart" className="relative">
            <Button variant="secondary" size="sm" className="relative">
              Cart
              {itemsCount > 0 && (
                <span className="ml-2 inline-flex min-w-5 items-center justify-center rounded-full bg-primary px-1 text-xs text-primary-foreground">
                  {itemsCount}
                </span>
              )}
            </Button>
          </Link>
          <ModeToggle />
        </div>
      </nav>
    </header>
  )
}
