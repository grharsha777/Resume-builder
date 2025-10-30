/* ==================== SAMPLE DATA ==================== */
const sampleResumes = [
  {
    id: "res_001",
    name: "Software Engineer Resume",
    template: "modern-professional",
    ats_score: 87,
    views: 156,
    downloads: 23,
    personal_info: {
      name: "Alex Chen",
      email: "alex.chen@email.com",
      phone: "+1 (555) 123-4567",
      location: "San Francisco, CA",
      linkedin: "linkedin.com/in/alexchen",
      website: "alexchen.dev",
    },
    summary:
      "Experienced Full-Stack Software Engineer with 5+ years developing scalable web applications. Proven track record of reducing load times by 40% and implementing CI/CD pipelines that improved deployment efficiency by 60%.",
    skills: [
      "JavaScript",
      "Python",
      "React",
      "Node.js",
      "PostgreSQL",
      "AWS",
      "Docker",
      "Git",
    ],
  },
];

const templates = [
  {
    id: "modern-professional",
    name: "Modern Professional",
    category: "professional",
  },
  {
    id: "creative-design",
    name: "Creative Design",
    category: "creative",
  },
  {
    id: "executive-leadership",
    name: "Executive Leadership",
    category: "executive",
  },
];

const jobDescriptions = [
  {
    title: "Senior Software Engineer",
    keywords: [
      "Python",
      "Java",
      "distributed systems",
      "machine learning",
      "scalability",
      "microservices",
      "cloud platforms",
      "leadership",
      "mentoring",
    ],
  },
];

/* ==================== GLOBAL STATE ==================== */
const state = {
  currentSection: "dashboard", // dashboard | templates | builder
  currentResume: null,
  darkMode: false,
};

/* ==================== ELEMENT REFS ==================== */
const el = {
  // Navigation
  navButtons: document.querySelectorAll(".nav-btn"),
  createResumeBtn: document.getElementById("createResumeBtn"),
  themeToggle: document.getElementById("themeToggle"),
  // Sections
  dashboard: document.getElementById("dashboardSection"),
  templates: document.getElementById("templatesSection"),
  builder: document.getElementById("builderSection"),
  // Dashboard elements
  resumeGrid: document.getElementById("resumeGrid"),
  statViews: document.getElementById("statViews"),
  statDownloads: document.getElementById("statDownloads"),
  statAts: document.getElementById("statAts"),
  // Templates
  templateGrid: document.getElementById("templateGrid"),
  templateSearch: document.getElementById("templateSearch"),
  // Builder
  builderTitle: document.getElementById("builderTitle"),
  backToDashboard: document.getElementById("backToDashboard"),
  fullName: document.getElementById("fullName"),
  email: document.getElementById("email"),
  phone: document.getElementById("phone"),
  summary: document.getElementById("summary"),
  skills: document.getElementById("skills"),
  generateSummaryBtn: document.getElementById("generateSummaryBtn"),
  calculateAtsBtn: document.getElementById("calculateAtsBtn"),
  atsStatus: document.getElementById("atsStatus"),
  previewContent: document.getElementById("previewContent"),
    saveResumeBtn: document.getElementById("saveResumeBtn"),

};

/* ==================== INIT ==================== */
function init() {
  renderDashboard();
  renderTemplates();
  attachEvents();
  feather.replace();
}

document.addEventListener("DOMContentLoaded", init);

/* ==================== RENDER FUNCTIONS ==================== */
function renderDashboard() {
  // Stats
  const totalViews = sampleResumes.reduce((acc, r) => acc + r.views, 0);
  const totalDownloads = sampleResumes.reduce((acc, r) => acc + r.downloads, 0);
  const avgAts =
    sampleResumes.reduce((acc, r) => acc + r.ats_score, 0) /
    sampleResumes.length;

  el.statViews.textContent = totalViews;
  el.statDownloads.textContent = totalDownloads;
  el.statAts.textContent = isNaN(avgAts) ? 0 : Math.round(avgAts);

  // Chart
  const ctx = document.getElementById("atsTrendChart").getContext("2d");
  new Chart(ctx, {
    type: "line",
    data: {
      labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
      datasets: [
        {
          label: "ATS Score",
          data: [70, 75, 78, 82, 85, 87],
          backgroundColor: "#1FB8CD",
          borderColor: "#1FB8CD",
          fill: false,
          tension: 0.4,
        },
      ],
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: false },
      },
      scales: {
        y: {
          beginAtZero: true,
          max: 100,
        },
      },
    },
  });

  // Resume cards
  el.resumeGrid.innerHTML = "";
  sampleResumes.forEach((resume) => {
    const card = document.createElement("div");
    card.className = "card template-card";
    card.innerHTML = `
      <div class="card__body">
        <h3>${resume.name}</h3>
        <p class="my-8">ATS Score: ${resume.ats_score}</p>
        <button class="btn btn--primary btn--sm" data-open-builder="${resume.id}">Edit</button>
      </div>`;
    el.resumeGrid.appendChild(card);
  });
}

function renderTemplates(filter = "") {
  el.templateGrid.innerHTML = "";
  templates
    .filter((t) => t.name.toLowerCase().includes(filter.toLowerCase()))
    .forEach((template) => {
      const card = document.createElement("div");
      card.className = "card template-card";
      card.setAttribute("data-template-id", template.id);
      card.innerHTML = `
        <div class="card__body">
          <h3>${template.name}</h3>
          <p class="my-8 text-sm">Category: ${template.category}</p>
        </div>`;
      el.templateGrid.appendChild(card);
    });
}

function renderPreview() {
  if (!state.currentResume) return;
  const { personal_info, summary, skills } = state.currentResume;
  el.previewContent.innerHTML = `
    <div class="resume-basic">
      <h1>${personal_info.name}</h1>
      <p>${personal_info.email} | ${personal_info.phone}</p>
      <h2>Professional Summary</h2>
      <p>${summary}</p>
      <h2>Skills</h2>
      <ul>${skills.map((s) => `<li>${s}</li>`).join("")}</ul>
    </div>`;
}

/* ==================== EVENT HANDLERS ==================== */
function attachEvents() {
  // Sidebar nav buttons
  el.navButtons.forEach((btn) =>
    btn.addEventListener("click", () => navigate(btn.dataset.section))
  );

  // Create resume button
  el.createResumeBtn.addEventListener("click", () => {
    const newResume = {
      id: `res_${Date.now()}`,
      name: "Untitled Resume",
      template: "modern-professional",
      ats_score: 0,
      views: 0,
      downloads: 0,
      personal_info: {
        name: "",
        email: "",
        phone: "",
      },
      summary: "",
      skills: [],
    };
    state.currentResume = newResume;
    populateBuilderFields();
    navigate("builder");
  });

  // Template search
  el.templateSearch.addEventListener("input", (e) => {
    renderTemplates(e.target.value);
  });

  // Delegated click for opening builder from resume card
  el.resumeGrid.addEventListener("click", (e) => {
    const id = e.target.getAttribute("data-open-builder");
    if (!id) return;
    const resume = sampleResumes.find((r) => r.id === id);
    if (resume) {
      state.currentResume = JSON.parse(JSON.stringify(resume)); // clone
      populateBuilderFields();
      navigate("builder");
    }
  });

  // Back button
  el.backToDashboard.addEventListener("click", () => navigate("dashboard"));

  // Form inputs live update
  [el.fullName, el.email, el.phone, el.summary, el.skills].forEach((inp) =>
    inp.addEventListener("input", handleFormUpdate)
  );

el.generateSummaryBtn.addEventListener("click", async () => {
  const name = el.fullName.value || "Candidate";
  const skills = el.skills.value.split(",").map(s => s.trim());
  const response = await fetch("http://localhost:5000/api/resumes/generate-summary", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, skills, experience: 2 }),
  });
  const data = await response.json();
  el.summary.value = data.summary || "Error generating summary.";
  handleFormUpdate();
});


  // ATS Calculation
  el.calculateAtsBtn.addEventListener("click", () => {
    const score = calculateAtsScore();
    el.atsStatus.classList.remove("hidden", "status--info", "status--error");
    el.atsStatus.classList.add("status--success");
    el.atsStatus.textContent = `ATS Compatibility Score: ${score}/100`;
  });
    // 💾 SAVE RESUME TO BACKEND
  el.saveResumeBtn.addEventListener("click", async () => {
    if (!state.currentResume) {
      alert("Please create or open a resume first!");
      return;
    }

    const resumeData = {
      name: el.fullName.value,
      email: el.email.value,
      phone: el.phone.value,
      summary: el.summary.value,
      skills: el.skills.value.split(",").map(s => s.trim()),
      ats_score: calculateAtsScore(),
      template: state.currentResume.template || "modern-professional",
    };

    try {
      const res = await fetch("http://localhost:5000/api/resume", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(resumeData),
      });

      const data = await res.json();

      if (res.ok) {
        console.log("✅ Resume saved:", data);
        alert("Resume saved successfully!");
      } else {
        console.error("❌ Error saving resume:", data.message);
        alert("Failed to save resume.");
      }
    } catch (error) {
      console.error("❌ Network error:", error);
      alert("Could not connect to the backend.");
    }
  });


  // Theme toggle
  el.themeToggle.addEventListener("click", () => {
    state.darkMode = !state.darkMode;
    document.documentElement.setAttribute(
      "data-color-scheme",
      state.darkMode ? "dark" : "light"
    );
  });
}

function navigate(section) {
  state.currentSection = section;
  // Hide all
  el.dashboard.classList.add("hidden");
  el.templates.classList.add("hidden");
  el.builder.classList.add("hidden");

  switch (section) {
    case "dashboard":
      el.dashboard.classList.remove("hidden");
      break;
    case "templates":
      el.templates.classList.remove("hidden");
      break;
    case "builder":
      el.builder.classList.remove("hidden");
      break;
  }
}

function populateBuilderFields() {
  const { personal_info, summary, skills } = state.currentResume;
  el.builderTitle.textContent = state.currentResume.name;
  el.fullName.value = personal_info.name || "";
  el.email.value = personal_info.email || "";
  el.phone.value = personal_info.phone || "";
  el.summary.value = summary || "";
  el.skills.value = (skills || []).join(", ");
  renderPreview();
}

function handleFormUpdate() {
  if (!state.currentResume) return;
  state.currentResume.personal_info.name = el.fullName.value;
  state.currentResume.personal_info.email = el.email.value;
  state.currentResume.personal_info.phone = el.phone.value;
  state.currentResume.summary = el.summary.value;
  state.currentResume.skills = el.skills.value
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  renderPreview();

}
/* ==================== CALCULATE ATS SCORE ==================== */
function calculateAtsScore() {
  const summary = el.summary.value.toLowerCase();
  const skills = el.skills.value.toLowerCase().split(",").map(s => s.trim());

  // Simple scoring logic
  const keywords = ["javascript", "python", "react", "node", "aws", "docker"];
  let score = 0;

  keywords.forEach(k => {
    if (summary.includes(k) || skills.includes(k)) score += 15;
  });

  // Cap at 100
  return Math.min(score, 100);
}


