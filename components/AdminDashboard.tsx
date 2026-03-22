'use client';

import { useEffect, useMemo, useState } from 'react';
import { PortfolioRecord, PortfolioSection } from '@/lib/supabase';

/** Match public site order; DB uses alphabetical section order so hero was easy to miss. */
function sortRecordsForDisplay(list: PortfolioRecord[]): PortfolioRecord[] {
  const rank = (s: string) => {
    const i = sections.indexOf(s as PortfolioSection);
    return i === -1 ? 999 : i;
  };
  return [...list].sort((a, b) => {
    const bySection = rank(a.section) - rank(b.section);
    if (bySection !== 0) return bySection;
    return (a.sort_order ?? 0) - (b.sort_order ?? 0);
  });
}

const sections: PortfolioSection[] = [
  'hero',
  'about',
  'education',
  'experience',
  'leadership',
  'skills',
  'languages',
  'certifications',
  'contact',
];

const blankRecord: PortfolioRecord = {
  section: 'about',
  title: '',
  subtitle: '',
  description: '',
  start_date: '',
  end_date: '',
  sort_order: 1,
  metadata: {},
};

export function AdminDashboard({
  initialData,
}: {
  initialData: PortfolioRecord[];
}) {
  const [records, setRecords] = useState<PortfolioRecord[]>(
    Array.isArray(initialData) ? initialData : []
  );
  const [form, setForm] = useState<PortfolioRecord>(blankRecord);
  const [status, setStatus] = useState('');

  useEffect(() => {
    setRecords(Array.isArray(initialData) ? initialData : []);
  }, [initialData]);

  const sortedRecords = useMemo(
    () => sortRecordsForDisplay(records),
    [records]
  );

  async function refresh() {
    try {
      const response = await fetch('/api/content');
      const data = await response.json();

      if (Array.isArray(data)) {
        setRecords(data);
      } else if (Array.isArray(data?.data)) {
        setRecords(data.data);
      } else {
        setRecords([]);
      }
    } catch (error) {
      console.error(error);
      setRecords([]);
      setStatus('Failed to refresh records');
    }
  }

  async function handleSave() {
    try {
      setStatus('Saving...');
      const method = form.id ? 'PUT' : 'POST';

      const sortOrder =
        typeof form.sort_order === 'number' && Number.isFinite(form.sort_order)
          ? form.sort_order
          : 1;

      const response = await fetch('/api/content', {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, sort_order: sortOrder }),
      });

      const body = await response.json().catch(() => ({}));

      if (!response.ok) {
        const msg =
          typeof body?.error === 'string' && body.error
            ? body.error
            : 'Failed to save';
        setStatus(msg);
        return;
      }

      setForm(blankRecord);
      setStatus('Saved');
      await refresh();
    } catch (error) {
      console.error(error);
      setStatus('Failed to save (network error)');
    }
  }

  async function handleDelete(id?: string) {
    if (!id) return;

    try {
      setStatus('Deleting...');

      const response = await fetch('/api/content', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      });

      const body = await response.json().catch(() => ({}));

      if (!response.ok) {
        const msg =
          typeof body?.error === 'string' && body.error
            ? body.error
            : 'Failed to delete';
        setStatus(msg);
        return;
      }

      setStatus('Deleted');
      await refresh();
    } catch (error) {
      console.error(error);
      setStatus('Failed to delete');
    }
  }

  return (
    <div className="min-h-screen bg-[#081849] px-6 py-10 text-white">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-[2rem] border border-white/10 bg-[#213885] p-6 shadow-xl">
          <h2 className="text-2xl font-black text-white">Content Editor</h2>
          <p className="mt-2 text-sm text-[#CCCACC]">
            Create, update, and delete every portfolio section.
          </p>

          <div className="mt-6 space-y-4">
            <select
              className="w-full rounded-2xl border border-white/15 bg-[#081849] px-4 py-3 text-white outline-none"
              value={form.section}
              onChange={(e) =>
                setForm({ ...form, section: e.target.value as PortfolioSection })
              }
            >
              {sections.map((section) => (
                <option key={section} value={section}>
                  {section}
                </option>
              ))}
            </select>

            <input
              className="w-full rounded-2xl border border-white/15 bg-[#081849] px-4 py-3 text-white placeholder-[#CCCACC] outline-none"
              placeholder="Title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />

            <input
              className="w-full rounded-2xl border border-white/15 bg-[#081849] px-4 py-3 text-white placeholder-[#CCCACC] outline-none"
              placeholder="Subtitle"
              value={form.subtitle || ''}
              onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
            />

            <textarea
              className="min-h-36 w-full rounded-2xl border border-white/15 bg-[#081849] px-4 py-3 text-white placeholder-[#CCCACC] outline-none"
              placeholder="Description"
              value={form.description || ''}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <input
                className="w-full rounded-2xl border border-white/15 bg-[#081849] px-4 py-3 text-white placeholder-[#CCCACC] outline-none"
                placeholder="Start date / year"
                value={form.start_date || ''}
                onChange={(e) => setForm({ ...form, start_date: e.target.value })}
              />
              <input
                className="w-full rounded-2xl border border-white/15 bg-[#081849] px-4 py-3 text-white placeholder-[#CCCACC] outline-none"
                placeholder="End date / year"
                value={form.end_date || ''}
                onChange={(e) => setForm({ ...form, end_date: e.target.value })}
              />
            </div>

            <input
              className="w-full rounded-2xl border border-white/15 bg-[#081849] px-4 py-3 text-white placeholder-[#CCCACC] outline-none"
              type="number"
              placeholder="Sort order"
              value={form.sort_order}
              onChange={(e) =>
                setForm({ ...form, sort_order: Number(e.target.value) })
              }
            />

            <textarea
              className="min-h-32 w-full rounded-2xl border border-white/15 bg-[#081849] px-4 py-3 text-white placeholder-[#CCCACC] outline-none"
              placeholder='Metadata JSON'
              value={JSON.stringify(form.metadata || {}, null, 2)}
              onChange={(e) => {
                try {
                  setForm({ ...form, metadata: JSON.parse(e.target.value) });
                  setStatus('');
                } catch {
                  setStatus('Invalid JSON');
                }
              }}
            />

            <div className="flex gap-3">
              <button
                type="button"
                onClick={handleSave}
                className="rounded-2xl bg-[#893172] px-5 py-3 font-semibold text-white transition hover:bg-[#5F3475]"
              >
                Save
              </button>

              <button
                type="button"
                onClick={() => {
                  setForm(blankRecord);
                  setStatus('');
                }}
                className="rounded-2xl border border-white/15 px-5 py-3 font-semibold text-[#ECDFD2] transition hover:bg-white/5"
              >
                Reset
              </button>
            </div>

            {status ? <p className="text-sm text-[#ECDFD2]">{status}</p> : null}
          </div>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-[#213885] p-6 shadow-xl">
          <h2 className="text-2xl font-black text-white">Current Records</h2>

          <div className="mt-6 max-h-[min(70vh,720px)] space-y-4 overflow-y-auto pr-1">
            {Array.isArray(records) && records.length > 0 ? (
              sortedRecords.map((record) => (
                <div
                  key={record.id || `${record.section}-${record.title}`}
                  className="rounded-3xl border border-white/10 bg-[#081849] p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ECDFD2]">
                        {record.section}
                      </p>

                      <h3 className="text-lg font-bold text-white">
                        {record.title}
                      </h3>

                      {record.subtitle ? (
                        <p className="text-sm font-medium text-[#893172]">
                          {record.subtitle}
                        </p>
                      ) : null}

                      {record.description ? (
                        <p className="mt-2 text-sm leading-7 text-[#CCCACC]">
                          {record.description}
                        </p>
                      ) : null}
                    </div>

                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setForm(record)}
                        className="rounded-xl bg-[#5F3475] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#893172]"
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete(record.id)}
                        className="rounded-xl bg-red-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-600"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="rounded-3xl border border-white/10 bg-[#081849] p-5 text-[#CCCACC]">
                No records found.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}