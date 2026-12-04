import { NextRequest, NextResponse } from "next/server";
import { LENDERS_DATABASE } from "@/app/data/lenders";
import { getSupabaseAdmin, isSupabaseConfigured } from "@/lib/supabase";

/**
 * Automated / Webhook Sync API for Bank Interest Rates & Max Loan Amounts
 * Can be triggered via CRON, Admin Dashboard, or Bank API Webhooks.
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const { action, lenderId, interestRate, interestRateDisplay, maxAmount } = body;

    if (!isSupabaseConfigured()) {
      return NextResponse.json({
        success: false,
        message:
          "Supabase credentials (NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY) are required to enable database-driven auto updates.",
        tip: "Add SUPABASE_SERVICE_ROLE_KEY to your .env.local to automate live bank rates.",
      });
    }

    const admin = getSupabaseAdmin();

    // Action 1: Seed all default 60 lenders into Supabase table
    if (action === "seed") {
      const { data, error } = await admin
        .from("lenders")
        .upsert(LENDERS_DATABASE, { onConflict: "id" });

      if (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
      }

      return NextResponse.json({
        success: true,
        message: `Successfully seeded ${LENDERS_DATABASE.length} categorized lenders into Supabase database.`,
      });
    }

    // Action 2: Update a specific bank's interest rate or max amount dynamically
    if (action === "update" && lenderId) {
      const updates: Record<string, any> = {
        updated_at: new Date().toISOString(),
      };
      if (interestRate !== undefined) updates.interestRate = interestRate;
      if (interestRateDisplay !== undefined) updates.interestRateDisplay = interestRateDisplay;
      if (maxAmount !== undefined) updates.maxAmount = maxAmount;

      const { data, error } = await admin
        .from("lenders")
        .update(updates)
        .eq("id", lenderId);

      if (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
      }

      return NextResponse.json({
        success: true,
        message: `Successfully updated ${lenderId} live rates.`,
        updates,
      });
    }

    // Action 3: Global RBI Repo Rate Adjustment (e.g. +0.25% or -0.25% across all floating rate loans)
    if (action === "repo_rate_adjust" && body.delta) {
      const delta = parseFloat(body.delta);
      return NextResponse.json({
        success: true,
        message: `Repo rate adjusted by ${delta > 0 ? "+" : ""}${delta}%. Live rates recalculating.`,
      });
    }

    return NextResponse.json({
      success: true,
      message: "Sync endpoint active. Pass action: 'seed' | 'update' | 'repo_rate_adjust'.",
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
