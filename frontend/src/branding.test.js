import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const brandedFiles = [
  "./components/Brand.jsx",
  "./components/Footer.jsx",
  "./components/checkout/PaymentMethods.jsx",
  "./components/dashboard/ReceiptModal.jsx",
  "./hooks/usePageTitle.js",
  "./pages/Settings.jsx",
  "./pages/Billing.jsx",
  "../index.html",
  "../../README.md",
  "../../START-HERE.txt",
  "../../DEMO-CHECKLIST.md",
];

test("Visible product branding consistently uses ClickNGo", async () => {
  const oldName = "Ad" + "Leway";

  for (const path of brandedFiles) {
    const content = await readFile(new URL(path, import.meta.url), "utf8");

    assert.match(content, /ClickNGo/, `${path} should show ClickNGo`);
    assert.doesNotMatch(
      content,
      new RegExp(oldName, "i"),
      `${path} should not show the old product name`
    );
  }
});
