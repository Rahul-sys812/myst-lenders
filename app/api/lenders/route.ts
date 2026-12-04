import { NextResponse } from "next/server";
import {
  LENDERS_DATABASE,
  LENDERS_BY_CATEGORY,
  LENDER_SECTIONS,
} from "@/app/data/lenders";

export const dynamic = "force-static";

export async function GET() {
  return NextResponse.json({
    success: true,
    source: "static_seed",
    lenders: LENDERS_DATABASE,
    grouped: LENDERS_BY_CATEGORY,
    sections: LENDER_SECTIONS,
    lastUpdated: new Date().toISOString(),
  });
}
