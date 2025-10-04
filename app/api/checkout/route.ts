import { NextResponse } from "next/server"

export async function POST(req: Request) {
  const origin = req.headers.get("origin") || "http://localhost:3000"
  const { items } = await req.json()

  if (!process.env.STRIPE_SECRET_KEY) {
    return NextResponse.json(
      {
        error:
          "Stripe not configured. Add STRIPE_SECRET_KEY and NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY to enable checkout.",
      },
      { status: 400 },
    )
  }

  // Dynamically import to avoid bundling when unused
  const Stripe = (await import("stripe")).default
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
    apiVersion: "2024-06-20",
  })

  const line_items =
    (items || []).map((it: any) => ({
      price_data: {
        currency: "usd",
        product_data: { name: it.title },
        unit_amount: Math.round(Number(it.price) * 100),
      },
      quantity: it.quantity,
    })) || []

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items,
    success_url: `${origin}/checkout/success`,
    cancel_url: `${origin}/checkout/cancel`,
  })

  return NextResponse.json({ id: session.id, url: session.url })
}
