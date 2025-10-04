import { NextResponse } from "next/server"
import { dbConnect } from "@/lib/db"
import { Product } from "@/models/product"

export async function GET(_req: Request, { params }: { params: { slug: string } }) {
  try {
    await dbConnect()
  } catch {
    return NextResponse.json({ error: "DB not configured" }, { status: 500 })
  }

  const prod = await Product.findOne({ slug: params.slug }).lean()
  if (!prod) {
    return NextResponse.json({ error: "Not found" }, { status: 404 })
  }
  return NextResponse.json(prod)
}
