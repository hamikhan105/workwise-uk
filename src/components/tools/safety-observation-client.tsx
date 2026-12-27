"use client";

import React, { useEffect, useMemo, useState } from "react";
import { CheckCircle2, Download, Plus, Printer, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

type ObsType = "Unsafe Act" | "Unsafe Condition" | "Near Miss" | "Positive Observation";
type ObsSeverity = "Low" | "Medium" | "High";
type ObsStatus = "Open" | "Closed";

interface ObservationEntry {
  id: string;
  date: string;
  location: string;
  type: ObsType;
  severity: ObsSeverity;
  description: string;
  actionTaken: string;
  status: ObsStatus;
}

const STORAGE_KEY = "gulf-opportunities-safety-observations-v1";

export function SafetyObservationClient() {
  const [entries, setEntries] = useState<ObservationEntry[]>([]);
  const [location, setLocation] = useState("");
  const [type, setType] = useState<ObsType>("Unsafe Condition");
  const [severity, setSeverity] = useState<ObsSeverity>("Medium");
  const [description, setDescription] = useState("");
  const [actionTaken, setActionTaken] = useState("");
  const [filterStatus, setFilterStatus] = useState<"All" | ObsStatus>("All");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as ObservationEntry[];
        if (Array.isArray(parsed)) setEntries(parsed);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const persist = (next: ObservationEntry[]) => {
    setEntries(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore
    }
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!location.trim() || !description.trim()) return;
    const item: ObservationEntry = {
      id: `OBS-${Date.now().toString(36).toUpperCase()}`,
      date: new Date().toISOString().slice(0, 10),
      location: location.trim(),
      type,
      severity,
      description: description.trim(),
      actionTaken: actionTaken.trim() || "Assigned to site supervisor",
      status: "Open",
    };
    persist([item, ...entries]);
    setLocation("");
    setDescription("");
    setActionTaken("");
  };

  const toggleStatus = (id: string) => {
    persist(
      entries.map((item) =>
        item.id === id
          ? { ...item, status: item.status === "Open" ? "Closed" : "Open" }
          : item
      )
    );
  };

  const removeEntry = (id: string) => {
    persist(entries.filter((item) => item.id !== id));
  };

  const exportCsv = () => {
    const header = ["ID", "Date", "Location", "Type", "Severity", "Description", "Action Taken", "Status"];
    const rows = entries.map((e) =>
      [e.id, e.date, e.location, e.type, e.severity, e.description, e.actionTaken, e.status]
        .map((v) => `"${String(v).replace(/"/g, '""')}"`)
        .join(",")
    );
    const csv = [header.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `safety-observations-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const visibleEntries = useMemo(() => {
    if (filterStatus === "All") return entries;
    return entries.filter((e) => e.status === filterStatus);
  }, [entries, filterStatus]);

  const openCount = entries.filter((e) => e.status === "Open").length;
  const closedCount = entries.filter((e) => e.status === "Closed").length;
  const highCount = entries.filter((e) => e.severity === "High" && e.status === "Open").length;

  return (
    <div className="space-y-8">
      {/* Live KPIs */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div className="rounded-md border border-hairline/20 bg-surface p-4">
          <p className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle">Total Logged</p>
          <p className="mt-1 font-mono text-2xl font-semibold text-ink">{entries.length}</p>
        </div>
        <div className="rounded-md border border-hairline/20 bg-surface p-4">
          <p className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle">Open Actions</p>
          <p className="mt-1 font-mono text-2xl font-semibold text-amber-500">{openCount}</p>
        </div>
        <div className="rounded-md border border-hairline/20 bg-surface p-4">
          <p className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle">High-Priority Open</p>
          <p className="mt-1 font-mono text-2xl font-semibold text-red-500">{highCount}</p>
        </div>
        <div className="rounded-md border border-hairline/20 bg-surface p-4">
          <p className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle">Closed Out</p>
          <p className="mt-1 font-mono text-2xl font-semibold text-emerald-500">{closedCount}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Entry Form */}
        <form
          onSubmit={handleAdd}
          className="no-print space-y-4 rounded-md border border-hairline/20 bg-surface p-6 lg:col-span-5"
        >
          <h2 className="text-lg font-semibold text-ink">Log Safety Observation</h2>
          <p className="text-xs text-ink-muted">
            Stored 100% locally in your browser. Export to CSV or Print for weekly client HSE reports.
          </p>

          <div>
            <label htmlFor="obs-loc" className="block text-xs font-medium text-ink">
              Site / Zone / Location *
            </label>
            <input
              id="obs-loc"
              type="text"
              required
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g. Tower B Level 4 / Laydown Yard"
              className="mt-1 h-10 w-full rounded border border-hairline/25 bg-canvas px-3 text-sm text-ink"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="obs-type" className="block text-xs font-medium text-ink">
                Category
              </label>
              <select
                id="obs-type"
                value={type}
                onChange={(e) => setType(e.target.value as ObsType)}
                className="mt-1 h-10 w-full rounded border border-hairline/25 bg-canvas px-2.5 text-xs text-ink"
              >
                <option value="Unsafe Condition">Unsafe Condition</option>
                <option value="Unsafe Act">Unsafe Act</option>
                <option value="Near Miss">Near Miss</option>
                <option value="Positive Observation">Positive Observation</option>
              </select>
            </div>
            <div>
              <label htmlFor="obs-sev" className="block text-xs font-medium text-ink">
                Risk Priority
              </label>
              <select
                id="obs-sev"
                value={severity}
                onChange={(e) => setSeverity(e.target.value as ObsSeverity)}
                className="mt-1 h-10 w-full rounded border border-hairline/25 bg-canvas px-2.5 text-xs text-ink"
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="obs-desc" className="block text-xs font-medium text-ink">
              Observation Details *
            </label>
            <textarea
              id="obs-desc"
              rows={3}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe what was observed..."
              className="mt-1 w-full rounded border border-hairline/25 bg-canvas p-2.5 text-xs text-ink"
            />
          </div>

          <div>
            <label htmlFor="obs-action" className="block text-xs font-medium text-ink">
              Immediate / Corrective Action
            </label>
            <input
              id="obs-action"
              type="text"
              value={actionTaken}
              onChange={(e) => setActionTaken(e.target.value)}
              placeholder="e.g. Barricaded edge & notified scaffolding foreman"
              className="mt-1 h-10 w-full rounded border border-hairline/25 bg-canvas px-3 text-xs text-ink"
            />
          </div>

          <Button type="submit" variant="primary" size="md" className="w-full">
            <Plus className="h-4 w-4" aria-hidden="true" /> Add Observation
          </Button>
        </form>

        {/* Log Table */}
        <section className="space-y-4 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex gap-1.5">
              {(["All", "Open", "Closed"] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setFilterStatus(s)}
                  className={`rounded border px-3 py-1 text-xs font-medium transition-colors ${
                    filterStatus === s
                      ? "border-maroon bg-maroon text-white"
                      : "border-maroon/25 bg-maroon-light/70 text-maroon hover:bg-maroon hover:text-white dark:border-maroon-soft/35 dark:bg-maroon/20 dark:text-[#F9D6DD]"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
            <div className="no-print flex gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={entries.length === 0}
                onClick={exportCsv}
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" /> Export CSV
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => window.print()}
              >
                <Printer className="h-3.5 w-3.5" aria-hidden="true" /> Print Log
              </Button>
            </div>
          </div>

          {visibleEntries.length === 0 ? (
            <div className="rounded-md border border-dashed border-hairline/25 bg-surface/50 p-10 text-center text-sm text-ink-muted">
              No safety observations logged yet. Use the form to record your first field observation or near miss.
            </div>
          ) : (
            <div className="space-y-3">
              {visibleEntries.map((item) => (
                <article
                  key={item.id}
                  className="rounded-md border border-hairline/20 bg-surface p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[10px] text-ink-subtle">{item.id}</span>
                      <span className="rounded bg-surface-alt px-2 py-0.5 font-mono text-[10px] uppercase text-ink">
                        {item.type}
                      </span>
                      <span
                        className={`rounded px-2 py-0.5 font-mono text-[10px] uppercase ${
                          item.severity === "High"
                            ? "bg-red-500/15 text-red-500"
                            : item.severity === "Medium"
                              ? "bg-amber-500/15 text-amber-500"
                              : "bg-emerald-500/15 text-emerald-500"
                        }`}
                      >
                        {item.severity}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] text-ink-subtle">{item.date}</span>
                  </div>
                  <p className="mt-2 text-sm font-semibold text-ink">{item.location}</p>
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted">{item.description}</p>
                  <p className="mt-2 text-xs text-ink-subtle">
                    <strong className="text-ink">Action:</strong> {item.actionTaken}
                  </p>
                  <div className="no-print mt-3 flex items-center justify-between border-t border-hairline/15 pt-2.5">
                    <button
                      type="button"
                      onClick={() => toggleStatus(item.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-electric hover:underline"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      {item.status === "Open" ? "Mark as Closed" : "Reopen Action"}
                    </button>
                    <button
                      type="button"
                      onClick={() => removeEntry(item.id)}
                      aria-label="Delete observation"
                      className="text-ink-subtle hover:text-red-500"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
