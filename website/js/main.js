const params = new URLSearchParams(location.search);
const card = j => `<article><details><summary><strong>${j.title}</strong><br>${j.department}, ${j.location}. ${j.experience}.</summary><p>${j.description || ""}</p><h3>Skills</h3><p>${j.skills || ""}</p><a class="btn" href="apply.html?code=${j.code}">Apply for this job</a></details></article>`;

const list = document.getElementById("jobs");
if (list) list.innerHTML = JOBS.map(card).join("") || "<p>No open jobs right now. Check again soon.</p>";

const detail = document.getElementById("job");
if (detail) {
  const j = JOBS.find(x => x.code === params.get("code"));
  detail.innerHTML = j
    ? `<h1>${j.title}</h1><p>${j.department}, ${j.location}. ${j.experience}.</p><p>${j.description}</p><h2>Skills</h2><p>${j.skills}</p><a class="btn" href="apply.html?code=${j.code}">Apply for this job</a>`
    : `<h1>Job not found</h1><p><a href="careers.html">See open jobs</a></p>`;
}

const form = document.getElementById("apply");
if (form) {
  const select = document.getElementById("jobSelect");
  JOBS.forEach(j => select.add(new Option(j.title, j.code)));
  if (JOBS.some(j => j.code === params.get("code"))) select.value = params.get("code");
  form.elements.retURL.value = new URL("apply.html?sent=1", location.href).href;
  if (params.get("sent")) document.getElementById("done").hidden = false;
}
