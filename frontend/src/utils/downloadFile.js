const quote = (value) => {
  let text = String(value ?? "");

  // Excel would run a cell that starts like a formula
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;

  return `"${text.replace(/"/g, '""')}"`;
};

export const downloadFile = (blob, name) => {
  const link = document.createElement("a");

  link.href = URL.createObjectURL(blob);
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
};

// rows: arrays of cells; the first row holds the headings
export const downloadCsv = (rows, name) => {
  const text = rows.map((row) => row.map(quote).join(",")).join("\r\n");

  // The mark at the start makes Excel read ₹ and Indian names correctly
  downloadFile(new Blob(["\ufeff", text], { type: "text/csv" }), name);
};
