import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "";

/**
 * Standard browser & public client for Supabase operations
 */
export const supabase = createClient(
  supabaseUrl || "https://placeholder.supabase.co",
  supabaseAnonKey || "placeholder-anon-key"
);

/**
 * Service role client for server-side admin operations (bypasses RLS)
 */
export function getSupabaseAdmin() {
  if (!supabaseUrl || !supabaseServiceKey) {
    // Fall back to anon key if service role is not provided
    return supabase;
  }
  return createClient(supabaseUrl, supabaseServiceKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}

/**
 * Server client using anon key
 */
export function getSupabaseServerClient() {
  return createClient(
    supabaseUrl || "https://placeholder.supabase.co",
    supabaseAnonKey || "placeholder-anon-key",
    {
      auth: {
        persistSession: false,
      },
    }
  );
}

/**
 * Checks if Supabase credentials are configured in environment variables
 */
export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
    !process.env.NEXT_PUBLIC_SUPABASE_URL.includes("placeholder") &&
    !process.env.NEXT_PUBLIC_SUPABASE_URL.includes("your-project-id")
  );
}

/**
 * Standardizes Indian / international phone numbers to E.164 format (+91...)
 */
export function formatPhoneNumber(mobile: string, countryCode = "+91"): string {
  const digits = mobile.replace(/\D/g, "");
  if (digits.length === 10) {
    return `${countryCode}${digits}`;
  }
  if (digits.length > 10 && !mobile.startsWith("+")) {
    return `+${digits}`;
  }
  if (mobile.startsWith("+")) {
    return mobile;
  }
  return `${countryCode}${digits}`;
}
