import { encode } from "uqr";

const makeQr = (text) => encode(text, { ecc: "M", border: 2 });

function QrCode({ text, label }) {
  const { size, data } = makeQr(text);

  const path = data
    .flatMap((row, y) => row.map((dark, x) => (dark ? `M${x} ${y}h1v1h-1z` : "")))
    .join("");

  return (
    <svg
      className="qr-code"
      viewBox={`0 0 ${size} ${size}`}
      role="img"
      aria-label={label}
      shapeRendering="crispEdges"
    >
      <rect width={size} height={size} fill="#ffffff" />
      <path d={path} fill="#0f1a2e" />
    </svg>
  );
}

export default QrCode;

const WIDTH = 1200;
const MARGIN = 60;

// Shortens a line until it fits the picture
const fit = (context, text) => {
  let line = text;

  while (context.measureText(line).width > WIDTH - MARGIN * 2) {
    line = `${line.replace(/…$/, "").slice(0, -1)}…`;
  }

  return line;
};

// Large picture for printing: the code with the name and address below it
// eslint-disable-next-line react-refresh/only-export-components
export const drawQrPicture = ({ text, title, address }) => {
  const { size, data } = makeQr(text);
  const cell = Math.floor((WIDTH - MARGIN) / size);
  const offset = Math.floor((WIDTH - cell * size) / 2);
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");

  canvas.width = WIDTH;
  canvas.height = WIDTH + 200;

  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = "#0f1a2e";

  data.forEach((row, y) =>
    row.forEach((dark, x) => {
      if (dark) context.fillRect(offset + x * cell, offset + y * cell, cell, cell);
    })
  );

  context.textAlign = "center";
  context.font = "700 60px Inter, Arial, sans-serif";
  context.fillText(fit(context, title), WIDTH / 2, WIDTH + 60);
  context.fillStyle = "#56637a";
  context.font = "400 36px Inter, Arial, sans-serif";
  context.fillText(fit(context, address), WIDTH / 2, WIDTH + 130);

  return new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
};
