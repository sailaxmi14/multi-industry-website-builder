// Address of the frontend. A "/" at its end is removed, because it would
// break the links and the CORS check.
const getClientUrl = () =>
  (process.env.CLIENT_URL || "http://localhost:5173").replace(/\/+$/, "");

export default getClientUrl;
