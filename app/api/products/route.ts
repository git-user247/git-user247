import { NextResponse } from "next/server"
import { dbConnect } from "@/lib/db"
import { Product } from "@/models/product"

export async function GET(req: Request) {
  try {
    await dbConnect().catch(() => {})
  } catch {
    // allow empty list if DB not configured
    return NextResponse.json({ data: [], total: 0, page: 1, pageSize: 0 })
  }

  const { searchParams } = new URL(req.url)
  const q = searchParams.get("q") || ""
  const category = searchParams.get("category") || undefined
  const minPrice = Number(searchParams.get("minPrice") || 0)
  const maxPrice = Number(searchParams.get("maxPrice") || Number.MAX_SAFE_INTEGER)
  const rating = Number(searchParams.get("rating") || 0)
  const featured = searchParams.get("featured")
  const page = Number(searchParams.get("page") || 1)
  const pageSize = Number(searchParams.get("pageSize") || 12)

  const query: any = {
    price: { $gte: minPrice, $lte: maxPrice },
    rating: { $gte: rating },
  }
  if (q) query.$text = { $search: q }
  if (category) query.category = category
  if (featured) query.featured = true

  const total = await Product.countDocuments(query)
  const data = await Product.find(query)
    .sort({ createdAt: -1 })
    .skip((page - 1) * pageSize)
    .limit(pageSize)
    .lean()

  return NextResponse.json({ data, total, page, pageSize })
}

export async function POST(req: Request) {
  // TODO: enforce admin auth when NextAuth is configured
  try {
    await dbConnect()
  } catch (e) {
    return NextResponse.json({ error: "Database not configured. Set MONGODB_URI." }, { status: 500 })
  }

  const body = await req.json()
  const { title, slug, description, images = [], price, stock, category, featured = false } = body

  if (!title || !slug || !description || typeof price !== "number" || typeof stock !== "number") {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
  }

  const created = await Product.create({
    title,
    slug,
    description,
    images,
    price,
    stock,
    category,
    featured,
  })

  return NextResponse.json(created, { status: 201 })
}
