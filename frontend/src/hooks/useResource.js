import { useEffect, useSyncExternalStore } from "react";

import api from "../services/api";

// Data the dashboard pages share, one entry per API address. A page shows the
// saved answer at once and refreshes it in the background, so moving between
// pages never starts with a loading screen.
const EMPTY = { data: null, error: "", loading: true };
const FRESH_FOR = 5000;

const entries = new Map();
const requests = new Map();
const listeners = new Set();

// Changes on login and logout, so a late answer for the last person is ignored
let session = 0;

const notify = () => listeners.forEach((listener) => listener());

const setEntry = (path, changes) => {
  entries.set(path, { ...EMPTY, ...entries.get(path), ...changes });
  notify();
};

const subscribe = (listener) => {
  listeners.add(listener);

  return () => listeners.delete(listener);
};

// Loads an address. A request that is already on its way is reused.
export const loadResource = (path) => {
  if (requests.has(path)) return requests.get(path);

  const startedIn = session;

  const request = api.get(path)
    .then(({ data }) => {
      if (startedIn !== session) return;
      setEntry(path, { data, error: "", loading: false, time: Date.now() });
    })
    .catch((error) => {
      if (startedIn !== session) return;
      setEntry(path, {
        error: error.response?.data?.message ||
          "Could not reach the server. Please try again.",
        status: error.response?.status,
        loading: false
      });
    })
    .finally(() => {
      if (requests.get(path) === request) requests.delete(path);
    });

  requests.set(path, request);

  return request;
};

// Changes the saved answer right after something was saved
export const updateResource = (path, change) => {
  const entry = entries.get(path);

  if (entry?.data) setEntry(path, { data: change(entry.data) });
};

// Makes every page load fresh data the next time it opens
export const refreshResources = (prefix) => {
  for (const path of entries.keys()) {
    if (path.startsWith(prefix)) setEntry(path, { time: 0 });
  }
};

export const clearResources = () => {
  session += 1;
  entries.clear();
  requests.clear();
  notify();
};

// { data, error, loading, reload } for an API address. Pass null to wait.
// poll: seconds between refreshes while the page is visible.
function useResource(path, { poll = 0 } = {}) {
  const entry = useSyncExternalStore(
    subscribe,
    () => (path && entries.get(path)) || EMPTY
  );

  useEffect(() => {
    if (!path) return undefined;

    const age = Date.now() - (entries.get(path)?.time ?? 0);

    if (age > FRESH_FOR) loadResource(path);

    if (!poll) return undefined;

    const timer = setInterval(() => {
      if (document.visibilityState === "visible") loadResource(path);
    }, poll * 1000);

    return () => clearInterval(timer);
  }, [path, poll]);

  return {
    ...entry,
    // Nothing to show yet: the first load failed
    failed: Boolean(entry.error && !entry.data),
    reload: () => {
      setEntry(path, { error: "", loading: true });
      loadResource(path);
    }
  };
}

export default useResource;
