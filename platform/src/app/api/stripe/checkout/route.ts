import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { getStripe, isStripeConfigured } from "@/lib/stripe";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  if (!isStripeConfigured()) {
    return NextResponse.json(
      { error: "Stripe is not configured. Set STRIPE_SECRET_KEY and NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY." },
      { status: 503 },
    );
  }

  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Sign in required." }, { status: 401 });
  }

  const stripe = getStripe();
  if (!stripe) {
    return NextResponse.json({ error: "Stripe unavailable." }, { status: 503 });
  }

  const origin = process.env.NEXT_PUBLIC_APP_URL ?? new URL(request.url).origin;

  const payment = await prisma.payment.create({
    data: {
      userId: session.sub,
      amountCents: 2900,
      description: "Acton360 Pro subscription",
      status: "PENDING",
    },
  });

  const checkout = await stripe.checkout.sessions.create({
    mode: "payment",
    success_url: `${origin}/dashboard?paid=1`,
    cancel_url: `${origin}/dashboard?paid=0`,
    customer_email: session.email,
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: "usd",
          unit_amount: 2900,
          product_data: {
            name: "Acton360 Pro",
            description: "Enhanced visibility and job tools",
          },
        },
      },
    ],
    metadata: { paymentId: payment.id, userId: session.sub },
  });

  await prisma.payment.update({
    where: { id: payment.id },
    data: { stripeSessionId: checkout.id },
  });

  return NextResponse.json({ url: checkout.url });
}
