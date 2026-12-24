const params = new URLSearchParams(location.search);

const safe = value => String(value ?? "")
  .replace(/[&<>"']/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[c]);

const list = document.getElementById("jobs");
const form = document.getElementById("apply");

function renderJob(j) {
  return `
    <article class="job-card">
      <details>
        <summary>
          <strong>${safe(j.title)}</strong><br>
          ${safe(j.department)} |
          ${safe(j.location || "Location not specified")} |
          ${safe(j.experience ?? "Not specified")} years
        </summary>

        <p>${safe(j.description || "No description available.")}</p>

        <h3>Skills</h3>
        <p>${safe(j.skills || "Skills not specified")}</p>

        <a class="btn"
           href="apply.html?code=${encodeURIComponent(j.code)}">
           Apply for this job
        </a>
      </details>
    </article>
  `;
}

async function loadJobs() {
  try {
    if (list) list.innerHTML = "<p>Loading open jobs...</p>";

    const response = await fetch(API);

    if (!response.ok) {
      throw new Error("Unable to load jobs");
    }

    const jobs = await response.json();

    if (!Array.isArray(jobs)) {
      throw new Error("Invalid jobs response");
    }

    if (list) {
      list.innerHTML = jobs.length
        ? jobs.map(renderJob).join("")
        : "<p>No open jobs right now.</p>";
    }

    if (form) {
      const select = document.getElementById("jobSelect");

      if (select) {
        select.innerHTML = '<option value="">Select a job</option>';

        jobs.forEach(j => {
          select.add(new Option(j.title, j.code));
        });

        const selectedCode = params.get("code");

        if (jobs.some(j => j.code === selectedCode)) {
          select.value = selectedCode;
        }
      }

      if (form.elements.retURL) {
        form.elements.retURL.value =
          new URL("apply.html?sent=1", location.href).href;
      }

      if (params.get("sent")) {
        const done = document.getElementById("done");
        if (done) done.hidden = false;
      }
    }

  } catch (error) {
    console.error("Job loading error:", error);

    if (list) {
      list.innerHTML =
        "<p>Unable to load jobs. Please try again later.</p>";
    }
  }
}

loadJobs();
