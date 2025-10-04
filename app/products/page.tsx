import ProductFilters from "@/components/product-filters"
import ProductCard from "@/components/product-card"

async function getProducts(query: string) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_VERCEL_URL ? "https://" + process.env.NEXT_PUBLIC_VERCEL_URL : ""}/api/products?${query}`,
    { next: { revalidate: 30 } },
  ).catch(() => null)
  if (!res || !res.ok) return { data: [], total: 0 }
  return res.json()
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Record<string, string>
}) {
  const query = new URLSearchParams(searchParams).toString()
  const { data = [] } = await getProducts(query)

  return (
    <main className="mx-auto max-w-6xl space-y-6 px-4 py-6">
      <h1 className="text-2xl font-semibold">All Products</h1>
      <ProductFilters />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
        {data.map((p: any) => (
          <ProductCard key={p._id} _id={p._id} slug={p.slug} title={p.title} price={p.price} image={p.images?.[0]} />
        ))}
      </div>
    </main>
  )
}
