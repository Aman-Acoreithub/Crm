"use client";

import { useState, useMemo } from "react";
import { ChevronUp, ChevronDown } from "lucide-react";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import "jspdf-autotable";

export default function DataTable({
  columns,
  data,
  pageSizeOptions = [ 5,10, 20],
  defaultPageSize = 5,
  searchable = true,
}) {
  const [search, setSearch] = useState("");
  const [sortConfig, setSortConfig] = useState(null);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(defaultPageSize);


  /* ================= SEARCH ================= */
  const filteredData = useMemo(() => {
    if (!search) return data;
    return data.filter((row) =>
      Object.values(row).some((val) =>
        String(val).toLowerCase().includes(search.toLowerCase())
      )
    );
  }, [search, data]);

  /* ================= SORT ================= */
  const sortedData = useMemo(() => {
    if (!sortConfig) return filteredData;
    const { key, direction } = sortConfig;

    return [...filteredData].sort((a, b) => {
      if (a[key] < b[key]) return direction === "asc" ? -1 : 1;
      if (a[key] > b[key]) return direction === "asc" ? 1 : -1;
      return 0;
    });
  }, [filteredData, sortConfig]);

  /* ================= PAGINATION ================= */
  const totalPages = Math.ceil(sortedData.length / pageSize);

  const paginatedData = useMemo(() => {
    const start = (page - 1) * pageSize;
    return sortedData.slice(start, start + pageSize);
  }, [sortedData, page, pageSize]);

  const toggleSort = (key) => {
    setPage(1);
    setSortConfig((prev) =>
      prev?.key === key
        ? { key, direction: prev.direction === "asc" ? "desc" : "asc" }
        : { key, direction: "asc" }
    );
  };

  /* ================= EXPORT ================= */
  const exportCSV = () => {
    const worksheet = XLSX.utils.json_to_sheet(sortedData);
    const csv = XLSX.utils.sheet_to_csv(worksheet);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "table-data.csv";
    link.click();
  };

  const exportExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(sortedData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Data");
    XLSX.writeFile(workbook, "table-data.xlsx");
  };

  const exportPDF = () => {
    const doc = new jsPDF();
    const headers = ["#", ...columns.map((c) => c.label)];
    const rows = sortedData.map((row, i) => [
      i + 1,
      ...columns.map((c) => row[c.key]),
    ]);

    doc.autoTable({
      head: [headers],
      body: rows,
    });

    doc.save("table-data.pdf");
  };

  return (
    <div className="space-y-4">
      {/* ===== Controls ===== */}
      <div className="flex flex-wrap gap-3 justify-between items-center">
        <div className="flex gap-3 items-center">
          {searchable && (
            <input
              placeholder="Search..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="
                px-4 py-2 rounded-xl
                bg-white/10 text-white
                border border-white/10
                placeholder:text-white/40
                outline-none
              "
            />
          )}

          <select
            value={pageSize}
            onChange={(e) => {
              setPageSize(Number(e.target.value));
              setPage(1);
            }}
            className="
              px-3 py-2 rounded-xl
              bg-slate-900 text-white
              border border-white/10
              outline-none
            "
          >
            {pageSizeOptions.map((size) => (
              <option
                key={size}
                value={size}
                className="bg-slate-900 text-white"
              >
                {size} / page
              </option>
            ))}
          </select>
        </div>

        <div className="flex gap-2">
          <button onClick={exportCSV} className="px-3 py-2 rounded-xl bg-white/10 text-white hover:bg-white/20">
            CSV
          </button>
          <button onClick={exportExcel} className="px-3 py-2 rounded-xl bg-white/10 text-white hover:bg-white/20">
            Excel
          </button>
          <button onClick={exportPDF} className="px-3 py-2 rounded-xl bg-white/10 text-white hover:bg-white/20">
            PDF
          </button>
        </div>
      </div>

      {/* ===== Table ===== */}
      <div className="rounded-xl overflow-hidden bg-white/5 backdrop-blur-xl border border-white/10">
        <div className="overflow-x-auto">
          <table className="w-full table-fixed">
            <thead>
              <tr className="border-b border-white/10 bg-white/5">
                <th className="w-14 px-6 py-4 text-center text-white/80 font-semibold text-sm">
                  #
                </th>

                {columns.map((col) => (
                  <th
                    key={col.key}
                    onClick={() => col.sortable && toggleSort(col.key)}
                    className={`px-6 py-4 text-left text-white/80 font-semibold text-sm ${
                      col.sortable ? "cursor-pointer select-none" : ""
                    }`}
                  >
                    <div className="flex items-center gap-1">
                      {col.label}
                      {sortConfig?.key === col.key &&
                        (sortConfig.direction === "asc" ? (
                          <ChevronUp size={14} />
                        ) : (
                          <ChevronDown size={14} />
                        ))}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {paginatedData.map((row, i) => (
                <tr
                  key={i}
                  className="border-b border-white/5 hover:bg-white/5 transition-colors"
                >
                  <td className="w-14 px-6 py-4 text-center text-white/50">
                    {(page - 1) * pageSize + i + 1}
                  </td>

                  {columns.map((col) => (
                    <td key={col.key} className="px-6 py-4 text-left text-white/80">
                      {col.render
                        ? col.render(row[col.key], row)
                        : row[col.key]}
                    </td>
                  ))}
                </tr>
              ))}

              {paginatedData.length === 0 && (
                <tr>
                  <td
                    colSpan={columns.length + 1}
                    className="px-6 py-6 text-center text-white/50"
                  >
                    No data found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ===== Pagination ===== */}
      <div className="flex justify-between items-center text-white/60">
        <span>
          Page {page} of {totalPages || 1}
        </span>

        <div className="flex gap-2">
          <button
            disabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
            className="px-3 py-1 rounded-lg bg-white/10 disabled:opacity-40"
          >
            Prev
          </button>
          <button
            disabled={page === totalPages}
            onClick={() => setPage((p) => p + 1)}
            className="px-3 py-1 rounded-lg bg-white/10 disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
