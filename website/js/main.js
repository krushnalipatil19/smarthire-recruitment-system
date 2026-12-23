const params = new URLSearchParams(location.search);
const safe = v => String(v ?? "").replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const info = j => [j.department, j.location, j.experience === "" ? "" : j.experience + " years experience"].filter(Boolean).join(", ");
const card = j => `<article><h3><a href="job-details.html?code=${encodeURIComponent(j.code)}">${safe(j.title)}</a></h3><p>${safe(info(j))}</p></article>`;
const list = document.getElementById("jobs");
const detail = document.getElementById("job");
const form = document.getElementById("apply");
if (form) {
  form.elements.retURL.value = new URL("apply.html?sent=1", location.href).href;
  if (params.get("sent")) document.getElementById("done").hidden = false;
}

if (list) list.innerHTML = localStorage.getItem("jobsHtml") || "<p>Loading jobs...</p>";
fetch(API).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).then(data => {
  const jobs = data.map(j => ({ ...j, experience: j.experience ?? "" }));
  if (list) list.innerHTML = jobs.map(card).join("") || "<p>No open jobs right now.</p>"; if (list) localStorage.setItem("jobsHtml", list.innerHTML);
  if (detail) {
    const j = jobs.find(x => x.code === params.get("code"));
    detail.innerHTML = j
      ? `<h1>${safe(j.title)}</h1><p>${safe(info(j))}</p><p>${safe(j.description)}</p><h2>Skills</h2><p>${safe(j.skills)}</p><a class="btn" href="apply.html?code=${encodeURIComponent(j.code)}">Apply for this job</a>`
      : `<h1>Job not found</h1><p><a href="careers.html">See open jobs</a></p>`;
  }
  if (form) {
    const select = document.getElementById("jobSelect");
    jobs.forEach(j => select.add(new Option(j.title, j.code)));
    if (jobs.some(j => j.code === params.get("code"))) select.value = params.get("code");
  }
}).catch(() => {
  const box = list || detail;
  if (box) box.innerHTML = "<p>Could not load jobs. Please try again later.</p>";
});
