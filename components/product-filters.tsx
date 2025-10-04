"use client"

import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { useCallback, useEffect, useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function ProductFilters() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const [q, setQ] = useState(searchParams.get("q") || "")
  const [category, setCategory] = useState(searchParams.get("category") || "")

  // Debounce search input
  useEffect(() => {
    const t = setTimeout(() => {
      const params = new URLSearchParams(searchParams)
      if (q) params.set("q", q)
      else params.delete("q")
      router.push(`${pathname}?${params.toString()}`)
    }, 400)
    return () => clearTimeout(t)
  }, [q])

  const apply = useCallback(() => {
    const params = new URLSearchParams(searchParams)
    if (category) params.set("category", category)
    else params.delete("category")
    router.push(`${pathname}?${params.toString()}`)
  }, [category, pathname, router, searchParams])

  const reset = useCallback(() => {
    router.push(pathname)
    setQ("")
    setCategory("")
  }, [pathname, router])

  return (
    <div className="flex flex-col gap-2 rounded-lg border border-border bg-card p-3 md:flex-row md:items-end">
      <div className="flex flex-1 flex-col gap-1">
        <label className="text-sm text-muted-foreground">Search</label>
        <Input placeholder="Search products" value={q} onChange={(e) => setQ(e.target.value)} />
      </div>
      <div className="flex flex-1 flex-col gap-1">
        <label className="text-sm text-muted-foreground">Category</label>
        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger>
            <SelectValue placeholder="All categories" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="apparel">Apparel</SelectItem>
            <SelectItem value="electronics">Electronics</SelectItem>
            <SelectItem value="home">Home</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="flex gap-2">
        <Button onClick={apply}>Apply</Button>
        <Button variant="secondary" onClick={reset}>
          Reset
        </Button>
      </div>
    </div>
  )
}
