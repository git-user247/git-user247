import Image from "next/image"
import { notFound } from "next/navigation"
import AddToCart from "./primitives"

async function getProduct(slug: string) {
  const base = process.env.NEXT_PUBLIC_VERCEL_URL ? "https://" + process.env.NEXT_PUBLIC_VERCEL_URL : ""
  const res = await fetch(`${base}/api/products/slug/${slug}`, { next: { revalidate: 30 } }).catch(() => null)
  if (!res || !res.ok) return null
  return res.json()
}

export default async function ProductDetail({
  params,
}: {
  params: { slug: string }
}) {
  const product = await getProduct(params.slug)
  if (!product) return notFound()

  return (
    <main className="mx-auto max-w-6xl space-y-6 px-4 py-6">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-lg border border-border bg-card p-3">
          <Image
            src={product.images?.[0] || `/placeholder.svg?height=600&width=600&query=product+image`}
            alt={product.title}
            width={600}
            height={600}
            className="h-auto w-full rounded-md object-cover"
          />
        </div>
        <div className="space-y-4">
          <h1 className="text-2xl font-semibold">{product.title}</h1>
          <p className="text-muted-foreground">{product.description}</p>
          <div className="text-xl font-semibold">${Number(product.price).toFixed(2)}</div>
          <AddToCart
            productId={product._id}
            slug={product.slug}
            title={product.title}
            price={product.price}
            image={product.images?.[0]}
          />
        </div>
      </div>
    </main>
  )
}

export const dynamic = "force-static"
