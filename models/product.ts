import type mongoose from "mongoose"
import { Schema, models, model } from "mongoose"

const ProductSchema = new Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true, index: true },
    description: { type: String, required: true },
    images: [{ type: String }],
    price: { type: Number, required: true, min: 0 },
    stock: { type: Number, required: true, min: 0 },
    category: { type: String, index: true },
    rating: { type: Number, default: 0, min: 0, max: 5 },
    featured: { type: Boolean, default: false },
  },
  { timestamps: true },
)

export type ProductDocument = mongoose.InferSchemaType<typeof ProductSchema>

export const Product = models.Product || model("Product", ProductSchema)
