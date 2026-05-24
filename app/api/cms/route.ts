import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

export const dynamic = 'force-dynamic';

const CMS_TABLE = "portfolio_cms";

// GET /api/cms — fetch portfolio data
export async function GET() {
  try {
    const { data, error } = await supabaseAdmin
      .from(CMS_TABLE)
      .select("id, data")
      .order("id", { ascending: true })
      .limit(1)
      .maybeSingle();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ id: data?.id ?? null, data: data?.data ?? null });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}

// POST /api/cms — save portfolio data
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { id, data } = body;

    if (!data) {
      return NextResponse.json({ error: "No data provided" }, { status: 400 });
    }

    if (id) {
      // Update existing row
      const { error } = await supabaseAdmin
        .from(CMS_TABLE)
        .update({ data, updated_at: new Date().toISOString() })
        .eq("id", id);

      if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    } else {
      // Insert new row (first time)
      const { data: inserted, error } = await supabaseAdmin
        .from(CMS_TABLE)
        .insert({ data })
        .select("id")
        .single();

      if (error) return NextResponse.json({ error: error.message }, { status: 500 });
      return NextResponse.json({ success: true, id: inserted.id });
    }

    return NextResponse.json({ success: true });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
