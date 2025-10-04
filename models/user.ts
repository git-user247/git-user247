import { Schema, models, model } from "mongoose"

const UserSchema = new Schema(
  {
    name: String,
    email: { type: String, required: true, unique: true },
    passwordHash: String, // for email/password if you add later
    role: { type: String, enum: ["user", "admin"], default: "user" },
    address: {
      line1: String,
      line2: String,
      city: String,
      state: String,
      postalCode: String,
      country: String,
    },
  },
  { timestamps: true },
)

export const User = models.User || model("User", UserSchema)
