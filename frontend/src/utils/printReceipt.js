const styles = `
  @page { margin: 16mm; }
  * { box-sizing: border-box; margin: 0; }
  body { color: #16213a; font: 14px/1.5 Inter, Arial, sans-serif; }
  .receipt-top, .receipt-people, .receipt-total {
    display: flex; justify-content: space-between; gap: 32px;
  }
  .receipt-top { padding-bottom: 20px; border-bottom: 2px solid #16213a; }
  .receipt-top svg { width: 34px; height: 34px; }
  .receipt-top strong { font-size: 22px; }
  .receipt-people { margin: 24px 0; }
  .receipt-people dt, .receipt small, .receipt-note { color: #56637a; }
  .receipt-people dd { margin: 0 0 10px; font-weight: 600; }
  table { width: 100%; border-collapse: collapse; }
  th, td { padding: 12px 0; border-bottom: 1px solid #dfe6ed; text-align: left; }
  th:last-child, td:last-child { text-align: right; }
  .receipt-total { padding: 16px 0; font-size: 18px; font-weight: 700; }
  .receipt-note { margin-top: 24px; }
`;

// Prints one part of the page on its own, or saves it as a PDF from the
// browser's print window.
export function printReceipt(element, title) {
  const frame = document.createElement("iframe");

  frame.title = "Receipt for printing";
  frame.style.cssText = "position:fixed;width:0;height:0;border:0;";
  document.body.append(frame);

  const page = frame.contentDocument;

  page.title = title;

  const style = page.createElement("style");

  style.textContent = styles;
  page.head.append(style);
  page.body.append(page.importNode(element, true));

  // The browser names the PDF after the page that prints it
  const previous = document.title;

  document.title = title;
  frame.contentWindow.addEventListener("afterprint", () => {
    document.title = previous;
    setTimeout(() => frame.remove(), 0);
  });
  frame.contentWindow.focus();
  frame.contentWindow.print();
}
