"use client"

import { Button } from "@/components/ui/button"
import { useCart } from "@/hooks/use-cart"

export default function AddToCart({
  productId,
  slug,
  title,
  price,
  image,
}: {
  productId: string
  slug: string
  title: string
  price: number
  image?: string
}) {
  const { addItem } = useCart()
  return <Button onClick={() => addItem({ productId, slug, title, price, image, quantity: 1 })}>Add to Cart</Button>
}
