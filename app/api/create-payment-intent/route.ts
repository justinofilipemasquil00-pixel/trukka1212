import { NextResponse } from "next/server"
import { getSupabaseServerClient } from "@/lib/supabase/server"

export async function POST(request: Request) {
  try {
    const { tripId, amount } = await request.json()

    const supabase = await getSupabaseServerClient()

    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Get trip details
    const { data: trip } = await supabase
      .from("trips")
      .select(
        `
        *,
        loads (
          cargo_owner_id,
          price
        )
      `,
      )
      .eq("id", tripId)
      .single()

    if (!trip) {
      return NextResponse.json({ error: "Trip not found" }, { status: 404 })
    }

    // Verify user is the cargo owner
    if (trip.loads.cargo_owner_id !== user.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
    }

    // Get driver user ID
    const { data: driver } = await supabase.from("truck_drivers").select("user_id").eq("id", trip.driver_id).single()

    if (!driver) {
      return NextResponse.json({ error: "Driver not found" }, { status: 404 })
    }

    // Create payment record
    const { data: payment, error: paymentError } = await supabase
      .from("payments")
      .insert({
        trip_id: tripId,
        payer_id: user.id,
        payee_id: driver.user_id,
        amount: amount || trip.loads.price,
        status: "pending",
        payment_method: "card",
      })
      .select()
      .single()

    if (paymentError) throw paymentError

    // In production, integrate with Stripe or another payment provider
    // For now, we'll simulate a successful payment
    const { error: updateError } = await supabase
      .from("payments")
      .update({
        status: "completed",
        transaction_id: `sim_${Date.now()}`,
      })
      .eq("id", payment.id)

    if (updateError) throw updateError

    return NextResponse.json({
      success: true,
      paymentId: payment.id,
      message: "Payment processed successfully",
    })
  } catch (error: any) {
    console.error("[v0] Payment error:", error)
    return NextResponse.json({ error: error.message || "Payment failed" }, { status: 500 })
  }
}
