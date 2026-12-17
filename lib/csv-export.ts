/**
 * RFC-4180 CSV cell formatter and client-side UTF-8 (with BOM) file download.
 * Includes a UTF-8 BOM so Malayalam Unicode text renders cleanly in Excel.
 */
export function toCsvCell(value: unknown): string {
  const str = value === null || value === undefined ? "" : String(value);
  return `"${str.replace(/"/g, '""')}"`;
}

export function slugifyFilename(value: string, fallback = "report"): string {
  return (
    value
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || fallback
  );
}

export function downloadCsvFile(
  filename: string,
  headers: string[],
  rows: Array<Array<unknown>>,
): void {
  const headerLine = headers.map(toCsvCell).join(",");
  const dataLines = rows.map((row) => row.map(toCsvCell).join(","));
  const csvContent = `\uFEFF${[headerLine, ...dataLines].join("\r\n")}`;
  const blob = new Blob([csvContent], {
    type: "text/csv;charset=utf-8;",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename.endsWith(".csv") ? filename : `${filename}.csv`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}
