import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

function normalizeRow(body: Record<string, unknown>, mode: 'insert' | 'update') {
  const sortRaw = body.sort_order;
  const sort =
    typeof sortRaw === 'number' && Number.isFinite(sortRaw)
      ? sortRaw
      : typeof sortRaw === 'string' && sortRaw.trim() !== '' && Number.isFinite(Number(sortRaw))
        ? Number(sortRaw)
        : 1;

  const base: Record<string, unknown> = {
    section: body.section,
    title: typeof body.title === 'string' ? body.title : '',
    subtitle: body.subtitle ?? null,
    description: body.description ?? null,
    start_date: body.start_date ?? null,
    end_date: body.end_date ?? null,
    sort_order: sort,
    metadata:
      body.metadata && typeof body.metadata === 'object' && !Array.isArray(body.metadata)
        ? (body.metadata as Record<string, unknown>)
        : {},
  };

  if (mode === 'insert') {
    base.is_featured = Boolean(body.is_featured);
  } else if (typeof body.is_featured === 'boolean') {
    base.is_featured = body.is_featured;
  }

  return base;
}

export async function GET() {
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!serviceKey?.trim()) {
    return NextResponse.json(
      { error: 'Missing SUPABASE_SERVICE_ROLE_KEY. Add it to .env.local and restart the dev server.' },
      { status: 500 }
    );
  }

  const { data, error } = await supabaseAdmin().from('portfolio_content').select('*').order('section').order('sort_order');
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}

export async function POST(request: NextRequest) {
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!serviceKey?.trim()) {
    return NextResponse.json(
      { error: 'Missing SUPABASE_SERVICE_ROLE_KEY. Add it to .env.local and restart the dev server.' },
      { status: 500 }
    );
  }

  const payload = (await request.json()) as Record<string, unknown>;
  const row = normalizeRow(payload, 'insert');
  const { error } = await supabaseAdmin().from('portfolio_content').insert(row);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}

export async function PUT(request: NextRequest) {
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!serviceKey?.trim()) {
    return NextResponse.json(
      { error: 'Missing SUPABASE_SERVICE_ROLE_KEY. Add it to .env.local and restart the dev server.' },
      { status: 500 }
    );
  }

  const payload = (await request.json()) as Record<string, unknown>;
  const id = payload.id as string | undefined;
  if (!id || typeof id !== 'string') {
    return NextResponse.json({ error: 'Update requires a valid record id.' }, { status: 400 });
  }

  const row = normalizeRow(payload, 'update');
  const { error } = await supabaseAdmin().from('portfolio_content').update(row).eq('id', id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}

export async function DELETE(request: NextRequest) {
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!serviceKey?.trim()) {
    return NextResponse.json(
      { error: 'Missing SUPABASE_SERVICE_ROLE_KEY. Add it to .env.local and restart the dev server.' },
      { status: 500 }
    );
  }

  const { id } = await request.json();
  const { error } = await supabaseAdmin().from('portfolio_content').delete().eq('id', id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
