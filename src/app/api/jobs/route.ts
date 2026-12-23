import { NextRequest, NextResponse } from "next/server";
import { getActiveJobs } from "@/lib/jobs-repository";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const q = (searchParams.get("q") || "").trim().toLowerCase();
  const country = (searchParams.get("country") || "").trim();
  const category = (searchParams.get("category") || "").trim();
  const page = Math.max(1, Number(searchParams.get("page") || "1") || 1);
  const limit = Math.min(50, Math.max(1, Number(searchParams.get("limit") || "20") || 20));

  const { jobs, source, supabaseConnected } = await getActiveJobs();

  const filtered = jobs.filter((job) => {
    if (country && job.country !== country) return false;
    if (category && job.category !== category) return false;
    if (q) {
      const text = `${job.title} ${job.company} ${job.city} ${job.country} ${job.certificates.join(" ")}`.toLowerCase();
      if (!text.includes(q)) return false;
    }
    return true;
  });

  const start = (page - 1) * limit;
  const items = filtered.slice(start, start + limit);

  return NextResponse.json(
    {
      ok: true,
      source,
      supabaseConnected,
      total: filtered.length,
      page,
      limit,
      totalPages: Math.max(1, Math.ceil(filtered.length / limit)),
      items,
    },
    {
      status: 200,
      headers: {
        "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
      },
    }
  );
}
