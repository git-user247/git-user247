"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { useCart } from "@/hooks/use-cart"

type Props = {
  _id: string
  slug: string
  title: string
  price: number
  image?: string
}

export default function ProductCard({ _id, slug, title, price, image }: Props) {
  const { addItem } = useCart()
  return (
    <Card className="bg-card text-card-foreground">
      <CardHeader className="p-0">
        <Link href={`/product/${slug}`} className="block">
          <Image
            src={image || `/placeholder.svg?height=400&width=400&query=product+image`}
            alt={title}
            width={400}
            height={400}
            className="h-56 w-full rounded-t-lg object-cover"
          />
        </Link>
      </CardHeader>
      <CardContent className="space-y-1 p-4">
        <Link href={`/product/${slug}`} className="text-pretty font-medium hover:underline">
          {title}
        </Link>
        <div className="text-sm text-muted-foreground">${price.toFixed(2)}</div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button className="w-full" onClick={() => addItem({ productId: _id, slug, title, price, image, quantity: 1 })}>
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  )
}
