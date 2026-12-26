const API = "https://orgfarm-f25cde6364-dev-ed.develop.my.salesforce-sites.com/services/apexrest/jobs";
const realFetch = window.fetch.bind(window);
window.fetch = (url, options) => {
  if (url !== API) return realFetch(url, options);
  const stop = new AbortController();
  const timer = setTimeout(() => stop.abort(), 2000);
  return realFetch(url, { ...options, signal: stop.signal })
    .then(r => { if (!r.ok) throw new Error(r.status); return r; })
    .catch(() => realFetch("jobs.json", { cache: "no-cache" }))
    .finally(() => clearTimeout(timer));
};
