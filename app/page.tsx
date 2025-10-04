import ProductCard from "@/components/product-card"

async function getFeatured() {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_VERCEL_URL ? "https://" + process.env.NEXT_PUBLIC_VERCEL_URL : ""}/api/products?featured=1`,
    {
      // RSC fetch – cache and revalidate as needed
      next: { revalidate: 60 },
    },
  ).catch(() => null)

  if (!res || !res.ok) return { data: [] as any[] }
  return res.json()
}

export default async function HomePage() {
  const { data: featured = [] } = await getFeatured()

  return (
    <main className="mx-auto max-w-6xl space-y-6 px-4 py-6">
      <section className="rounded-lg border border-border bg-card p-6 text-center">
        <h1 className="text-balance text-2xl font-semibold">Discover Products You’ll Love</h1>
        <p className="mt-2 text-muted-foreground">Hand-picked featured items and trending picks.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Featured</h2>
        {featured.length === 0 ? (
          <p className="text-muted-foreground">No featured products yet.</p>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
            {featured.map((p: any) => (
              <ProductCard
                key={p._id}
                _id={p._id}
                slug={p.slug}
                title={p.title}
                price={p.price}
                image={p.images?.[0]}
              />
            ))}
          </div>
        )}
      </section>
    </main>
  )
}
