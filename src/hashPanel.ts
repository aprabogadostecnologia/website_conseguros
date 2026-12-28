import { useSyncExternalStore } from "react";

// Panels (claims, service details, process steps, legal texts) live in the URL
// hash, so they can be linked to and the browser's Back button closes them.

const EVENT = "conseguros:hash";
let closing = false;

const notify = () => window.dispatchEvent(new Event(EVENT));

function subscribe(callback: () => void) {
  const onTraverse = () => {
    closing = false;
    callback();
  };
  window.addEventListener("popstate", onTraverse);
  window.addEventListener("hashchange", onTraverse);
  window.addEventListener(EVENT, callback);
  return () => {
    window.removeEventListener("popstate", onTraverse);
    window.removeEventListener("hashchange", onTraverse);
    window.removeEventListener(EVENT, callback);
  };
}

export const useHash = () => useSyncExternalStore(subscribe, () => window.location.hash.slice(1));

export function openPanel(id: string) {
  // Moving from one panel to another replaces the entry, so Back leaves both.
  if (window.history.state?.panel) window.history.replaceState({ panel: true }, "", `#${id}`);
  else window.history.pushState({ panel: true }, "", `#${id}`);
  notify();
}

export function closePanel() {
  if (closing) return;
  if (window.history.state?.panel) {
    closing = true;
    window.history.back();
    return;
  }
  // The page was opened directly on the panel's link: there is nothing to go back to.
  setSectionHash("");
}

/** Reflects the section being visited in the URL without adding history entries. */
export function setSectionHash(id: string) {
  const { pathname, search } = window.location;
  window.history.replaceState(null, "", id ? `#${id}` : pathname + search);
  notify();
}
