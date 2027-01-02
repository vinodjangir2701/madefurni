"use client";

import { useMemo, useState } from "react";

const PAGE_SIZE = 10;

/**
 * Client-side search + filter + sort + pagination over an already-fetched
 * array. Admin datasets here are small enough (hundreds, not millions of
 * rows) that server-side paging isn't worth the added API complexity yet
 * — if that changes, this is the seam to swap for real pagination params.
 */
export function DataGrid({
  rows,
  columns,
  searchPlaceholder = "Search…",
  searchFields,
  filter,
  emptyLabel = "Nothing here yet.",
  selectable = false,
  bulkActions,
}) {
  const [query, setQuery] = useState("");
  const [filterValue, setFilterValue] = useState("all");
  const [sortKey, setSortKey] = useState(null);
  const [sortDir, setSortDir] = useState("asc");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState(new Set());

  const filtered = useMemo(() => {
    let result = rows;
    if (filter && filterValue !== "all") {
      result = result.filter((row) => filter.getValue(row) === filterValue);
    }
    if (query.trim() && searchFields) {
      const q = query.toLowerCase();
      result = result.filter((row) => searchFields(row).toLowerCase().includes(q));
    }
    return result;
  }, [rows, query, searchFields, filter, filterValue]);

  const sorted = useMemo(() => {
    if (!sortKey) return filtered;
    const col = columns.find((c) => c.key === sortKey);
    if (!col?.sortValue) return filtered;
    const copy = [...filtered];
    copy.sort((a, b) => {
      const av = col.sortValue(a);
      const bv = col.sortValue(b);
      const cmp =
        typeof av === "number" && typeof bv === "number"
          ? av - bv
          : String(av).localeCompare(String(bv));
      return sortDir === "asc" ? cmp : -cmp;
    });
    return copy;
  }, [filtered, sortKey, sortDir, columns]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
  const pageRows = sorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const pageIds = pageRows.map((r) => r.id);
  const allPageSelected = pageIds.length > 0 && pageIds.every((id) => selected.has(id));

  function handleSort(key) {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
    setPage(1);
  }

  function toggleRow(id) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function togglePage() {
    setSelected((prev) => {
      const next = new Set(prev);
      if (allPageSelected) {
        pageIds.forEach((id) => next.delete(id));
      } else {
        pageIds.forEach((id) => next.add(id));
      }
      return next;
    });
  }

  function clearSelection() {
    setSelected(new Set());
  }

  return (
    <div className="overflow-hidden rounded-lg border border-ink/10 bg-white shadow-card">
      {(searchFields || filter) && (
        <div className="flex flex-wrap items-center gap-3 border-b border-ink/10 p-3">
          {searchFields && (
            <input
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder={searchPlaceholder}
              className="w-full max-w-xs rounded-md border border-ink/15 px-3 py-1.5 text-sm focus:border-brand-red focus:outline-hidden"
            />
          )}
          {filter && (
            <select
              value={filterValue}
              onChange={(e) => {
                setFilterValue(e.target.value);
                setPage(1);
              }}
              className="rounded-md border border-ink/15 px-3 py-1.5 text-sm focus:border-brand-red focus:outline-hidden"
              aria-label={filter.label}
            >
              <option value="all">All {filter.label}</option>
              {filter.options.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          )}
        </div>
      )}

      {selectable && bulkActions && selected.size > 0 && (
        <div className="flex items-center gap-3 border-b border-ink/10 bg-brand-red/5 px-4 py-2.5 text-sm">
          <span className="font-medium text-ink">{selected.size} selected</span>
          {bulkActions(Array.from(selected), clearSelection)}
          <button onClick={clearSelection} className="ml-auto text-ink/50 hover:text-ink">
            Clear
          </button>
        </div>
      )}

      {sorted.length === 0 ? (
        <p className="p-6 text-sm text-ink/50">{emptyLabel}</p>
      ) : (
        <>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-surface-off text-xs uppercase tracking-wide text-ink/50">
                <tr>
                  {selectable && (
                    <th className="w-10 px-4 py-3">
                      <input
                        type="checkbox"
                        checked={allPageSelected}
                        onChange={togglePage}
                        aria-label="Select all rows on this page"
                        className="h-4 w-4 rounded-sm border-ink/25"
                      />
                    </th>
                  )}
                  {columns.map((col) => (
                    <th
                      key={col.key}
                      className={`px-4 py-3 font-medium ${col.align === "right" ? "text-right" : col.align === "center" ? "text-center" : "text-left"}`}
                    >
                      {col.sortValue ? (
                        <button
                          onClick={() => handleSort(col.key)}
                          className="inline-flex items-center gap-1 hover:text-ink"
                        >
                          {col.header}
                          {sortKey === col.key && <span>{sortDir === "asc" ? "▲" : "▼"}</span>}
                        </button>
                      ) : (
                        col.header
                      )}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/5">
                {pageRows.map((row) => (
                  <tr
                    key={row.id}
                    className={`hover:bg-surface-off/60 ${selected.has(row.id) ? "bg-brand-red/5" : ""}`}
                  >
                    {selectable && (
                      <td className="w-10 px-4 py-3">
                        <input
                          type="checkbox"
                          checked={selected.has(row.id)}
                          onChange={() => toggleRow(row.id)}
                          aria-label="Select row"
                          className="h-4 w-4 rounded-sm border-ink/25"
                        />
                      </td>
                    )}
                    {columns.map((col) => (
                      <td
                        key={col.key}
                        className={`px-4 py-3 ${col.align === "right" ? "text-right" : col.align === "center" ? "text-center" : "text-left"}`}
                      >
                        {col.render(row)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-between border-t border-ink/10 px-4 py-3 text-sm">
              <span className="text-ink/50">
                Page {page} of {totalPages} — {sorted.length} row{sorted.length === 1 ? "" : "s"}
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="rounded-md border border-ink/15 px-3 py-1 disabled:opacity-40"
                >
                  Previous
                </button>
                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="rounded-md border border-ink/15 px-3 py-1 disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
