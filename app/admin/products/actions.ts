"use server"

import { dbConnect } from "@/lib/db"
import { Product } from "@/models/product"

export async function createProduct(input: {
  title: string
  slug: string
  description: string
  images?: string[]
  price: number
  stock: number
  category?: string
  featured?: boolean
}) {
  await dbConnect()
  // TODO: enforce admin auth once NextAuth configured
  const p = await Product.create(input)
  return JSON.parse(JSON.stringify(p))
}

export async function updateProduct(id: string, patch: Partial<Parameters<typeof Product.create>[0]>) {
  await dbConnect()
  // TODO: enforce admin auth once NextAuth configured
  const p = await Product.findByIdAndUpdate(id, patch, { new: true })
  return JSON.parse(JSON.stringify(p))
}

export async function deleteProduct(id: string) {
  await dbConnect()
  // TODO: enforce admin auth once NextAuth configured
  await Product.findByIdAndDelete(id)
  return { ok: true }
}
