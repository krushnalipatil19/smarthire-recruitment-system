const params = new URLSearchParams(window.location.search);

const list = document.getElementById("jobs");
const form = document.getElementById("apply");

let allJobs = [];

const safe = (value) => String(value ?? "")
  .replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);

// Display Job Details
function renderJob(job, index) {
  return `
    <article class="job-card">
      <details>
        <summary>
          <strong>${safe(job.title)}</strong>
          <br>
          ${safe(job.department || "Department not specified")} |
          ${safe(job.location || "Location not specified")} |
          ${safe(job.experience ?? "Not specified")} years
        </summary>

        <div class="job-details">
          <h3>Job Description</h3>
          <p>${safe(job.description || "Description not available.")}</p>

          <h3>Required Skills</h3>
          <p>${safe(job.skills || "Skills not specified.")}</p>

          <a class="btn"
             href="apply.html?code=${encodeURIComponent(job.code)}">
             Apply for this Job
          </a>
        </div>
      </details>
    </article>
  `;
}

// Load Dynamic Jobs from Salesforce
async function loadJobs() {
  if (!list) return;

  list.innerHTML = "<p>Loading Open Jobs...</p>";

  try {
    const response = await fetch(API, {
      method: "GET",
      headers: {
        "Accept": "application/json"
      }
    });

    if (!response.ok) {
      throw new Error(`Salesforce API Error: ${response.status}`);
    }

    const jobs = await response.json();

    if (!Array.isArray(jobs)) {
      throw new Error("Invalid Jobs API response");
    }

    allJobs = jobs;

    if (jobs.length === 0) {
      list.innerHTML = "<p>No Open Jobs available right now.</p>";
      return;
    }

    list.innerHTML = jobs.map(renderJob).join("");

  } catch (error) {
    console.error("SmartHire Jobs Error:", error);

    list.innerHTML = `
      <p>Unable to load Open Jobs.</p>
      <button type="button" onclick="location.reload()">
        Try Again
      </button>
    `;
  }
}

// Load Job Options in Application Form
async function loadApplicationJobs() {
  if (!form) return;

  const select = document.getElementById("jobSelect");

  if (select) {
    try {
      const response = await fetch(API, {
        headers: {
          "Accept": "application/json"
        }
      });

      if (!response.ok) {
        throw new Error("Unable to load application jobs");
      }

      const jobs = await response.json();

      if (!Array.isArray(jobs)) {
        throw new Error("Invalid Jobs response");
      }

      select.innerHTML = '<option value="">Select a Job</option>';

      jobs.forEach(job => {
        select.add(new Option(job.title, job.code));
      });

      const selectedCode = params.get("code");

      if (selectedCode && jobs.some(job => job.code === selectedCode)) {
        select.value = selectedCode;
      }

    } catch (error) {
      console.error("Application Jobs Error:", error);
      select.innerHTML = '<option value="">Unable to load jobs</option>';
    }
  }

  if (form.elements.retURL) {
    form.elements.retURL.value =
      new URL("apply.html?sent=1", window.location.href).href;
  }

  if (params.get("sent")) {
    const done = document.getElementById("done");

    if (done) {
      done.hidden = false;
    }
  }
}

// Start Website Functions
if (list) {
  loadJobs();
}

if (form) {
  loadApplicationJobs();
}
