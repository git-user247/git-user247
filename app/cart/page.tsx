"use client"

import Image from "next/image"
import { useCart } from "@/hooks/use-cart"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useState } from "react"

export default function CartPage() {
  const { items, updateQty, removeItem, total, clear } = useCart()
  const [loading, setLoading] = useState(false)
  const hasItems = items.length > 0

  async function checkout() {
    setLoading(true)
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items }),
      })
      const data = await res.json()
      if (!res.ok) {
        alert(data.error || "Checkout failed")
        return
      }
      if (data.url) window.location.href = data.url
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="mx-auto max-w-6xl space-y-6 px-4 py-6">
      <h1 className="text-2xl font-semibold">Your Cart</h1>
      {!hasItems ? (
        <p className="text-muted-foreground">Your cart is empty.</p>
      ) : (
        <>
          <div className="space-y-3">
            {items.map((it) => (
              <div
                key={it.productId}
                className="flex items-center justify-between rounded-lg border border-border bg-card p-3"
              >
                <div className="flex items-center gap-3">
                  <Image
                    src={it.image || `/placeholder.svg?height=80&width=80&query=product+thumb`}
                    alt={it.title}
                    width={80}
                    height={80}
                    className="h-20 w-20 rounded object-cover"
                  />
                  <div>
                    <div className="font-medium">{it.title}</div>
                    <div className="text-sm text-muted-foreground">${it.price.toFixed(2)}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Input
                    type="number"
                    className="w-20"
                    min={1}
                    value={it.quantity}
                    onChange={(e) => updateQty(it.productId, Number(e.target.value))}
                  />
                  <Button variant="secondary" onClick={() => removeItem(it.productId)}>
                    Remove
                  </Button>
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between">
            <div className="text-lg">
              Total: <span className="font-semibold">${total.toFixed(2)}</span>
            </div>
            <div className="flex gap-2">
              <Button variant="secondary" onClick={clear}>
                Clear
              </Button>
              <Button onClick={checkout} disabled={loading}>
                {loading ? "Processing..." : "Checkout"}
              </Button>
            </div>
          </div>
        </>
      )}
    </main>
  )
}
