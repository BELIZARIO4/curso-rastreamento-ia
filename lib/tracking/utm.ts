export function saveUTMs() {
  if (typeof window === "undefined") return;

  const params = new URLSearchParams(window.location.search);

  const utms = {
    utm_source: params.get("utm_source"),
    utm_campaign: params.get("utm_campaign"),
    utm_content: params.get("utm_content"),
    utm_medium: params.get("utm_medium"),
    utm_term: params.get("utm_term"),
    fbclid: params.get("fbclid"),
    gclid: params.get("gclid"),
  };

  localStorage.setItem("utms", JSON.stringify(utms));
}

export function getUTMs() {
  if (typeof window === "undefined") return {};

  const stored = localStorage.getItem("utms");

  if (!stored) return {};

  return JSON.parse(stored);
}
