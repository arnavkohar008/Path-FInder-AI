// Universal Stream Knowledge Base covering ALL major professions
const STREAM_DATABASE = {
  engineering: {
    label: "Engineering & Technology",
    roles: [
      {
        title: "Applied AI / Full-Stack AI Engineer",
        keywords: ["ai", "ml", "llm", "web", "app", "software", "python", "chatbot", "startup"],
        description:
          "Builds practical software and web applications powered by LLM APIs, retrieval pipelines, and structured prompts rather than training models from scratch.",
        requiredSkills: ["Python", "JavaScript", "Git & GitHub", "REST / LLM APIs", "SQL", "Prompt Evaluation"],
        companies: ["Product Startups", "Global Capability Centres (GCCs)", "AI SaaS Companies", "Digital Engineering Firms"],
        earlyProject: "Build a 'Study Notes-to-Quiz' web app with source verification and error handling.",
        gradProject: "Deploy a full-stack RAG document assistant with latency logging, unit tests, and a live GitHub demo."
      },
      {
        title: "Software Development Engineer (SDE — AI-Enabled)",
        keywords: ["software", "coding", "backend", "frontend", "web", "development", "dsa", "system"],
        description:
          "Designs, builds, and tests scalable backend services and user-facing applications—the strongest core foundation for campus placements and off-campus hiring.",
        requiredSkills: ["Data Structures & Algorithms", "Python / C++ / Java", "SQL & DBMS", "Backend APIs", "Git & Linux", "Testing"],
        companies: ["Product Tech Companies", "IT Services & Consulting", "FinTech Firms", "Enterprise GCCs"],
        earlyProject: "Build a student task & expense tracker with authentication and a clean database schema.",
        gradProject: "Build a multi-user API service with caching, automated tests, and Docker deployment."
      },
      {
        title: "Data & Analytics Engineer",
        keywords: ["data", "analytics", "statistics", "python", "ml", "visualization", "research"],
        description:
          "Cleans, queries, and models structured datasets into decision dashboards and predictive pipelines.",
        requiredSkills: ["SQL (Joins & Window Functions)", "Python (Pandas/NumPy)", "Statistics", "PowerBI / Streamlit", "Data Cleaning"],
        companies: ["E-Commerce & Quick-Commerce", "Banking & FinTech", "Analytics Consultancies", "Healthcare Tech"],
        earlyProject: "Analyze an Indian public dataset and publish an interactive Streamlit dashboard.",
        gradProject: "Build an end-to-end ETL pipeline and churn/demand forecasting dashboard with documented metrics."
      }
    ]
  },

  commerce: {
    label: "Commerce, Finance & Management",
    roles: [
      {
        title: "Financial & Business Analyst",
        keywords: ["finance", "accounting", "valuation", "business", "consulting", "investing", "audit", "strategy"],
        description:
          "Evaluates company financial statements, builds forecasting models, and turns business metrics into executive decisions.",
        requiredSkills: ["Advanced Excel & Financial Modelling", "Accounting & Ratio Analysis", "SQL", "PowerBI / Tableau", "Business Presentation"],
        companies: ["Big 4 Advisory Firms", "Investment & Corporate Banks", "Corporate FP&A Teams", "Management Consultancies"],
        earlyProject: "Build a 3-statement financial model and ratio comparison for two listed Indian companies.",
        gradProject: "Create an automated KPI & variance dashboard in PowerBI/Excel with an investment memo."
      },
      {
        title: "FinTech Product & Risk Analyst",
        keywords: ["fintech", "payments", "risk", "data", "product", "banking", "analytics", "startup"],
        description:
          "Bridges commerce domain knowledge with data analytics to optimize digital payments, credit risk, and customer retention.",
        requiredSkills: ["SQL", "Excel / Python Basics", "Credit & Fraud Metrics", "A/B Testing Basics", "Regulatory Compliance"],
        companies: ["Digital Payment & Lending Startups", "Neo-Banks", "Banking GCCs", "Credit Bureaus"],
        earlyProject: "Analyze UPI/digital payment adoption trends and map key customer drop-off points.",
        gradProject: "Design a credit-risk scorecard case study using SQL/Excel and present loss-mitigation rules."
      },
      {
        title: "ESG, Tax & Compliance Associate",
        keywords: ["tax", "gst", "law", "compliance", "audit", "sustainability", "esg", "corporate"],
        description:
          "Helps organizations comply with taxation frameworks, statutory audits, and sustainability reporting standards.",
        requiredSkills: ["GST & Direct Tax Fundamentals", "Tally / ERP Basics", "Excel Auditing", "ESG Reporting Frameworks", "Report Writing"],
        companies: ["CA & Tax Advisory Firms", "Corporate Finance Departments", "ESG Rating Agencies", "Multinational Shared Services"],
        earlyProject: "Prepare a practical GST input-tax-credit reconciliation checklist for a small business.",
        gradProject: "Draft a mock BRSR / ESG compliance audit report for an Indian mid-cap company."
      }
    ]
  },

  arts: {
    label: "Arts, Humanities & Social Sciences",
    roles: [
      {
        title: "UX Researcher & Human-Insights Specialist",
        keywords: ["psychology", "ux", "user", "research", "design", "behaviour", "human", "product"],
        description:
          "Studies how real people interact with apps and services, turning interviews and usability tests into better product designs.",
        requiredSkills: ["User Interviewing", "Usability Testing", "Survey Design", "Figma Prototyping Basics", "Insight Storytelling"],
        companies: ["Consumer Tech & SaaS Companies", "Design Studios", "EdTech & HealthTech Startups", "Digital Consultancies"],
        earlyProject: "Conduct usability tests with 5 classmates on a confusing college portal and document fixes.",
        gradProject: "Publish a full UX research portfolio case study showing research protocol, findings, and redesigned wireframes."
      },
      {
        title: "Public Policy & Economic Research Analyst",
        keywords: ["policy", "economics", "social", "government", "writing", "research", "development", "impact"],
        description:
          "Evaluates government schemes, market regulations, and social programs using qualitative and quantitative evidence.",
        requiredSkills: ["Policy Brief Writing", "Excel / R / Stata Basics", "Primary Survey Methods", "Data Visualization", "Literature Review"],
        companies: ["Policy Think Tanks", "CSR Foundations", "Development Consultancies", "Research Institutes"],
        earlyProject: "Write a 1,500-word evidence-backed policy brief on an Indian education or employment scheme.",
        gradProject: "Analyze NSSO/PLFS public survey data and publish a reproducible policy impact report."
      },
      {
        title: "Content Strategist & AI Evaluation Specialist",
        keywords: ["writing", "media", "communication", "ai", "content", "journalism", "language", "editorial"],
        description:
          "Crafts clear digital communication, editorial systems, and high-accuracy domain rubrics for evaluating Generative AI outputs.",
        requiredSkills: ["Structured Writing & Editing", "SEO & Audience Analytics", "Fact-Checking & Citations", "Prompt & Rubric Design", "CMS Tools"],
        companies: ["AI Training & Evaluation Platforms", "Digital Media Houses", "EdTech Platforms", "Brand & Content Agencies"],
        earlyProject: "Build a fact-checked explainer series or edit a student publication with clear style guidelines.",
        gradProject: "Create a portfolio of editorial pieces plus an AI fact-checking rubric demonstrating citation accuracy."
      }
    ]
  },

  science: {
    label: "Pure Sciences & Healthcare",
    roles: [
      {
        title: "Clinical Data & Biostatistics Associate",
        keywords: ["biology", "health", "clinical", "medical", "pharma", "data", "statistics", "research"],
        description:
          "Manages, validates, and analyzes clinical trial and healthcare datasets to ensure patient safety and regulatory accuracy.",
        requiredSkills: ["Biostatistics Fundamentals", "Excel & SQL", "R / Python Data Analysis", "Clinical Trial Standards (GCP)", "Data Validation"],
        companies: ["Clinical Research Organizations (CROs)", "Pharma & Biotech Firms", "Hospital Analytics Teams", "HealthTech Startups"],
        earlyProject: "Analyze an open public health dataset and visualize disease/nutrition trends with clear caveats.",
        gradProject: "Build a clinical data cleaning and statistical summary workflow using R or Python."
      },
      {
        title: "Bioinformatics & Computational Science Analyst",
        keywords: ["biotech", "genetics", "chemistry", "physics", "computational", "python", "lab", "ai"],
        description:
          "Applies programming and statistical tools to biological, chemical, or physical datasets.",
        requiredSkills: ["Python / R Basics", "Biological Databases (NCBI/PDB)", "Data Visualization", "Linux CLI Basics", "Scientific Writing"],
        companies: ["Genomics & Biotech Companies", "R&D Labs", "Agricultural Tech Firms", "Academic Research Centres"],
        earlyProject: "Reproduce a basic sequence-alignment or molecular-data visualization tutorial and document steps.",
        gradProject: "Build an automated pipeline analyzing public genomic or environmental datasets."
      },
      {
        title: "Quality Assurance & Regulatory Affairs Specialist",
        keywords: ["quality", "lab", "regulatory", "pharma", "testing", "manufacturing", "compliance", "chemistry"],
        description:
          "Ensures laboratory processes, pharmaceuticals, and scientific products meet national and international safety standards.",
        requiredSkills: ["GMP / GLP Standards", "Technical Documentation", "Root-Cause Analysis", "Excel Quality Logs", "Regulatory Guidelines"],
        companies: ["Pharmaceutical Manufacturers", "Food & Diagnostics Labs", "Medical Device Companies", "Testing Agencies"],
        earlyProject: "Document a standard operating procedure (SOP) and error-log template for a college lab experiment.",
        gradProject: "Complete a regulatory dossier case study mapping CDSCO/FDA compliance requirements."
      }
    ]
  },

  design: {
    label: "Design & Creative Media",
    roles: [
      {
        title: "Product Designer (UI/UX)",
        keywords: ["ui", "ux", "product", "app", "web", "figma", "interaction", "design"],
        description:
          "Designs intuitive digital interfaces, user flows, and scalable design systems grounded in user feedback.",
        requiredSkills: ["Figma (Auto-Layout & Components)", "Wireframing & Prototyping", "Usability Testing", "Design Systems", "HTML/CSS Basics"],
        companies: ["Product Tech Startups", "Digital Design Agencies", "E-Commerce Companies", "SaaS Firms"],
        earlyProject: "Redesign a cluttered mobile app screen flow with interactive Figma prototypes and user feedback.",
        gradProject: "Publish 3 end-to-end UI/UX case studies showing problem discovery, wireframes, and usability metrics."
      },
      {
        title: "Design Technologist / Creative Developer",
        keywords: ["frontend", "code", "interactive", "web", "animation", "css", "javascript", "creative"],
        description:
          "Bridges visual design and front-end engineering to build accessible, interactive web experiences.",
        requiredSkills: ["HTML5 & Modern CSS", "JavaScript Basics", "Figma-to-Code", "Web Accessibility (WCAG)", "Responsive Design"],
        companies: ["Interactive Web Studios", "Product Design Teams", "EdTech & Media Companies", "Tech Startups"],
        earlyProject: "Build a responsive interactive portfolio or micro-site using pure HTML, CSS, and JavaScript.",
        gradProject: "Develop a reusable, accessible UI component library with live interactive documentation."
      }
    ]
  },

  law: {
    label: "Law, Policy & Governance",
    roles: [
      {
        title: "Corporate, Tech & IP Law Associate",
        keywords: ["corporate", "tech", "ip", "privacy", "ai", "contracts", "startup", "commercial"],
        description:
          "Advises businesses and startups on contracts, intellectual property, data privacy, and emerging technology regulations.",
        requiredSkills: ["Contract Drafting", "Legal Research (SCC/Manupatra)", "Data Privacy & IT Law", "IP & Copyright Basics", "Due Diligence"],
        companies: ["Corporate Law Firms", "In-House Startup Legal Teams", "IP Boutiques", "Compliance Consultancies"],
        earlyProject: "Draft a plain-language privacy policy and terms-of-use analysis for a student software app.",
        gradProject: "Compile a contract-redlining portfolio and regulatory brief on Indian data protection rules."
      },
      {
        title: "Legal Ops, Regulatory & Public Policy Analyst",
        keywords: ["policy", "governance", "research", "regulation", "compliance", "public", "writing"],
        description:
          "Analyzes legislative bills, regulatory frameworks, and compliance workflows for institutions and think tanks.",
        requiredSkills: ["Legislative Analysis", "Structured Policy Writing", "Regulatory Mapping", "Excel / Document Workflows", "Stakeholder Briefs"],
        companies: ["Public Policy Think Tanks", "RegTech Firms", "Industry Associations", "Corporate Public Affairs Teams"],
        earlyProject: "Write a structured comparative note on a recent Indian regulatory amendment.",
        gradProject: "Publish a policy tracker or compliance playbook with cited statutory provisions."
      }
    ]
  }
};

// Stage-Specific Strategy Rules
const STAGE_STRATEGIES = {
  early_college: {
    badge: "1ST / 2ND YEAR STUDENT",
    roadmapTitle: "1st & 2nd Year Foundation & Exploration Plan",
    advice:
      "<strong>Stage Priority:</strong> You have runway on your side—avoid chasing narrow job titles or expensive bootcamps right now. Dedicate 70% of your self-study time to core stream fundamentals, 20% to building 1–2 small hands-on starter projects, and 10% to documenting your progress publicly.",
    steps: [
      {
        phase: "Weeks 1–4 • Foundations",
        title: "Master Core Stream Fundamentals",
        desc: "Strengthen the primary tools of your discipline using free, official resources before jumping to advanced buzzwords."
      },
      {
        phase: "Weeks 5–8 • Starter Build",
        title: "Create One Working Beginner Project",
        desc: "Build a practical mini-project solving a real student problem and publish it with clear documentation."
      },
      {
        phase: "Weeks 9–12 • Exploration",
        title: "Test Secondary Interests & Syllabus",
        desc: "Run one small experiment in a secondary interest area and check upcoming semester subjects to avoid overlap."
      },
      {
        phase: "Next Semester",
        title: "Join Clubs, Hackathons or Case Competitions",
        desc: "Collaborate in student teams, labs, or case challenges to build verified teamwork evidence."
      }
    ]
  },

  final_college: {
    badge: "3RD / FINAL YEAR STUDENT",
    roadmapTitle: "Internship & Campus Placement Readiness Plan",
    advice:
      "<strong>Stage Priority:</strong> Convert skills into verifiable proof for recruiters. Focus on core interview fundamentals tested for freshers, finish 2 end-to-end portfolio projects you can defend in depth, and apply across campus drives, GCC fresher tracks, and startups.",
    steps: [
      {
        phase: "Weeks 1–3 • Skill Audit",
        title: "Close High-Priority Interview Gaps",
        desc: "Focus strictly on the core skills tested in entry-level assessments for your target track."
      },
      {
        phase: "Weeks 4–8 • Portfolio",
        title: "Ship 2 End-to-End Portfolio Projects",
        desc: "Ensure each project has a live link, clear problem statement, and honest evaluation metrics."
      },
      {
        phase: "Weeks 9–10 • Positioning",
        title: "Align Resume & Mock Interviews",
        desc: "Connect every resume bullet to concrete project proof and practise explaining design decisions."
      },
      {
        phase: "Weeks 11–12 • Applications",
        title: "Target Multi-Tier Employers",
        desc: "Apply systematically to campus recruiters, GCC entry programs, and high-growth startups."
      }
    ]
  },

  graduated_job: {
    badge: "GRADUATED • JOB SEEKER",
    roadmapTitle: "90-Day Job Search & Proof-of-Work Sprint",
    advice:
      "<strong>Stage Priority:</strong> Employers hire graduates for immediate execution. Replace passive course-watching with visible proof-of-work (live projects, audited case studies, or open contributions), check real 0–1 yr job requirements directly on portals, and run a daily outreach routine.",
    steps: [
      {
        phase: "Weeks 1–2 • Market Check",
        title: "Audit 15 Real Entry-Level Job Postings",
        desc: "Inspect real postings on LinkedIn/Naukri/company career pages to verify exact 0–1 yr requirements."
      },
      {
        phase: "Weeks 3–6 • Flagship Proof",
        title: "Build a Role-Aligned Capstone Work Sample",
        desc: "Deliver one complete, realistic industry project or case study with public links."
      },
      {
        phase: "Weeks 7–10 • Outreach",
        title: "Combine Portal Applications with Direct Notes",
        desc: "Send concise, tailored messages to hiring managers linking directly to your live work sample."
      },
      {
        phase: "Weeks 11–12 • Iteration",
        title: "Log Interview Feedback & Fix Bottlenecks",
        desc: "Track every assignment or interview question gap and run focused 1-week improvement drills."
      }
    ]
  },

  graduated_upskill: {
    badge: "GRADUATED • UPSKILLING / SWITCH",
    roadmapTitle: "Structured Transition & Upskilling Roadmap",
    advice:
      "<strong>Stage Priority:</strong> Treat your existing degree or work experience as a domain advantage rather than starting from zero. Target hybrid roles that combine your background with new skills, using 2-week blocks with built-in buffer time.",
    steps: [
      {
        phase: "Weeks 1–3 • Bridge",
        title: "Identify High-Fit Hybrid Roles",
        desc: "Combine your current domain knowledge with high-demand analytical, digital, or AI workflows."
      },
      {
        phase: "Weeks 4–8 • Crossover Build",
        title: "Build a Domain-Crossover Project",
        desc: "Create a portfolio project bridging your prior field and target skill (e.g., Finance + Python, Psych + UX)."
      },
      {
        phase: "Weeks 9–12 • Validation",
        title: "Verify Official Credentials & Network",
        desc: "Rely on official documentation and practical case studies rather than expensive unverified courses."
      }
    ]
  }
};

// Cross-Discipline Sample Profiles
const SAMPLE_PROFILES = [
  {
    name: "Arnav Kohar (B.Tech CSE Year 1)",
    stream: "engineering",
    stage: "early_college",
    skills: "Python basics, HTML5, CSS3, JavaScript basics, Prompt Engineering",
    interests: "AI/ML, software development, UI/UX, startups",
    hours: 14,
    budget: "low",
    goal: "Build strong software & applied AI foundations before 3rd-year placements"
  },
  {
    name: "Ananya Verma (B.Com 2nd Year)",
    stream: "commerce",
    stage: "early_college",
    skills: "Accounting, Excel basics, business communication",
    interests: "Financial analysis, fintech, corporate consulting",
    hours: 10,
    budget: "free",
    goal: "Prepare for finance & analytics internships using free resources"
  },
  {
    name: "Rohan Kulkarni (B.A. Psychology Graduate)",
    stream: "arts",
    stage: "graduated_job",
    skills: "Research methods, user interviewing, academic writing, survey design",
    interests: "UX research, human behaviour, digital product design",
    hours: 20,
    budget: "free",
    goal: "Land an entry-level UX Researcher role at a product startup"
  },
  {
    name: "Meera Nair (B.Sc Biotechnology Final Year)",
    stream: "science",
    stage: "final_college",
    skills: "Lab techniques, biology, Excel, statistics basics",
    interests: "Clinical data analysis, healthcare research, bioinformatics",
    hours: 15,
    budget: "low",
    goal: "Transition into clinical data or biostatistics roles after graduation"
  }
];

let sampleIndex = 0;

function parseList(str) {
  return str
    .split(",")
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
}

function compareSkills(userSkills, requiredSkills) {
  const normalizedUser = userSkills.map((s) => s.toLowerCase());
  const have = [];
  const gaps = [];

  requiredSkills.forEach((req) => {
    const reqLower = req.toLowerCase();
    const matched = normalizedUser.some(
      (u) => reqLower.includes(u) || u.includes(reqLower.split(" ")[0])
    );
    if (matched) {
      have.push(req);
    } else {
      gaps.push(req);
    }
  });

  return { have, gaps };
}

function scoreRole(role, interestTokens, userSkills) {
  let score = 1;
  const combinedInput = [...interestTokens, ...userSkills].join(" ").toLowerCase();
  role.keywords.forEach((kw) => {
    if (combinedInput.includes(kw)) score += 2;
  });
  return score;
}

function generatePlan(profile, shouldScroll = true) {
  const streamData = STREAM_DATABASE[profile.stream];
  const stageData = STAGE_STRATEGIES[profile.stage];
  const userSkills = parseList(profile.skills);
  const interestTokens = parseList(profile.interests);
  const isGraduated = profile.stage.startsWith("graduated");

  const rankedRoles = [...streamData.roles]
    .map((role) => ({
      ...role,
      score: scoreRole(role, interestTokens, userSkills)
    }))
    .sort((a, b) => b.score - a.score);

  // Executive Banner
  const displayName = profile.name ? `${profile.name} — ` : "";
  document.getElementById("stageBadge").textContent = `${stageData.badge}  •  ${streamData.label.toUpperCase()}`;
  document.getElementById("resultHeadline").textContent = `${displayName}Career Path Report`;
  document.getElementById("resultSubheadline").textContent =
    `Skills: ${userSkills.join(", ")}  •  Interests: ${interestTokens.join(", ")}${profile.goal ? "  •  Goal: " + profile.goal : ""}`;

  document.getElementById("hoursMetric").textContent = `${profile.hours} hrs/wk`;
  document.getElementById("annualHoursMetric").textContent = `~${profile.hours * 40} hrs/yr`;

  const budgetLabels = {
    free: "Free Only (₹0)",
    low: "Low Budget",
    flexible: "Flexible"
  };
  document.getElementById("budgetMetric").textContent = budgetLabels[profile.budget];
  document.getElementById("stageStrategicAdvice").innerHTML = stageData.advice;

  // Career Cards
  const careerGrid = document.getElementById("careerCardsGrid");
  careerGrid.innerHTML = "";

  rankedRoles.forEach((role, idx) => {
    const { have, gaps } = compareSkills(userSkills, role.requiredSkills);
    const projectText = isGraduated ? role.gradProject : role.earlyProject;

    const card = document.createElement("div");
    card.className = `career-item ${idx === 0 ? "top-match" : ""}`;
    card.innerHTML = `
      <div>
        <div class="career-top">
          <span class="career-title">${idx + 1}. ${role.title}</span>
          <span class="match-tag ${idx === 0 ? "" : "secondary"}">
            ${idx === 0 ? "★ Best Fit" : "Strong Track"}
          </span>
        </div>
        <p class="career-desc">${role.description}</p>

        <div class="meta-block">
          <span class="meta-label">Skills You Have</span>
          <div class="tag-wrap">
            ${
              have.length > 0
                ? have.map((s) => `<span class="pill-have">✓ ${s}</span>`).join("")
                : `<span class="pill-company">Transferable base — build role specifics</span>`
            }
          </div>
        </div>

        <div class="meta-block">
          <span class="meta-label">Skill Gaps to Build</span>
          <div class="tag-wrap">
            ${
              gaps.length > 0
                ? gaps.map((g) => `<span class="pill-gap">+ ${g}</span>`).join("")
                : `<span class="pill-have">Core checklist covered!</span>`
            }
          </div>
        </div>

        <div class="meta-block">
          <span class="meta-label">Target Employers</span>
          <div class="tag-wrap">
            ${role.companies.map((c) => `<span class="pill-company">${c}</span>`).join("")}
          </div>
        </div>
      </div>

      <div class="project-box">
        <strong>${isGraduated ? "Portfolio Capstone:" : "Starter Project:"}</strong> ${projectText}
      </div>
    `;
    careerGrid.appendChild(card);
  });

  // Roadmap Grid
  document.getElementById("roadmapStageTitle").textContent = stageData.roadmapTitle;
  const roadmapGrid = document.getElementById("roadmapSteps");
  roadmapGrid.innerHTML = "";

  const hoursPerBlock = profile.hours * 2;
  stageData.steps.forEach((step) => {
    const card = document.createElement("div");
    card.className = "roadmap-card";
    card.innerHTML = `
      <span class="phase-badge">${step.phase}</span>
      <span class="phase-hours">Budget: ~${hoursPerBlock} hrs per 2-week block</span>
      <h4>${step.title}</h4>
      <p>${step.desc}</p>
    `;
    roadmapGrid.appendChild(card);
  });

  // Verification Cards
  const verifyGrid = document.getElementById("verificationChecklist");
  verifyGrid.innerHTML = `
    <div class="verify-item">
      <strong>1. Suggestion vs. Fact</strong>
      Treat this roadmap as structured decision support. Confirm live entry-level openings before committing.
    </div>
    <div class="verify-item">
      <strong>2. Check Experience Bands</strong>
      When checking salaries for <em>${rankedRoles[0].title}</em>, confirm numbers reflect 0–1 yr freshers, not 3–6 yr averages.
    </div>
    <div class="verify-item">
      <strong>3. Verify Primary Sources</strong>
      Prefer official company career pages and primary industry reports over promotional bootcamp blogs.
    </div>
    <div class="verify-item">
      <strong>4. Keep a 20% Time Buffer</strong>
      Within your ${profile.hours} hrs/week plan, reserve buffer blocks for college exams, interviews, or tough topics.
    </div>
  `;

  // Contextual Prompt Generator
  const promptText = `Act as an honest, realistic career advisor. Do not oversell or invent statistics.

CANDIDATE PROFILE:
- Stream / Discipline: ${streamData.label}
- Current Stage: ${stageData.badge}
- Current Skills: ${userSkills.join(", ")}
- Interests: ${interestTokens.join(", ")}
- Weekly Time Available: ${profile.hours} hours/week (~${profile.hours * 40} usable hours/year)
- Budget: ${budgetLabels[profile.budget]}
${profile.goal ? `- Specific Goal: ${profile.goal}\n` : ""}
TASK:
1. Evaluate these top paths for my stage: ${rankedRoles.map((r) => r.title).join(", ")}.
2. List ordered skill gaps and a 12-week plan broken into six 2-week blocks (${hoursPerBlock} hrs/block) with concrete outputs.
3. Separate [Fact] from [Judgement]. For any salary or hiring claim, provide source name, date, link, and experience band—or write "Not found" instead of guessing.`;

  document.getElementById("generatedPromptText").textContent = promptText;

  // Reveal Output & Scroll Smoothly
  const resultsEl = document.getElementById("resultsSection");
  resultsEl.classList.remove("hidden");

  if (shouldScroll) {
    resultsEl.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

// Form Submit
document.getElementById("careerForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const profile = {
    name: document.getElementById("fullName").value.trim(),
    stream: document.getElementById("stream").value,
    stage: document.getElementById("stage").value,
    skills: document.getElementById("currentSkills").value.trim(),
    interests: document.getElementById("interests").value.trim(),
    hours: parseInt(document.getElementById("weeklyHours").value, 10) || 14,
    budget: document.getElementById("budget").value,
    goal: document.getElementById("goalNote").value.trim()
  };
  generatePlan(profile, true);
});

// Sample Profiles Button
document.getElementById("loadSampleBtn").addEventListener("click", function () {
  const sample = SAMPLE_PROFILES[sampleIndex];
  sampleIndex = (sampleIndex + 1) % SAMPLE_PROFILES.length;

  document.getElementById("fullName").value = sample.name;
  document.getElementById("stream").value = sample.stream;
  document.getElementById("stage").value = sample.stage;
  document.getElementById("currentSkills").value = sample.skills;
  document.getElementById("interests").value = sample.interests;
  document.getElementById("weeklyHours").value = sample.hours;
  document.getElementById("budget").value = sample.budget;
  document.getElementById("goalNote").value = sample.goal;

  generatePlan(sample, true);
});

// Copy Prompt Button
document.getElementById("copyPromptBtn").addEventListener("click", function () {
  const text = document.getElementById("generatedPromptText").textContent;
  navigator.clipboard.writeText(text).then(() => {
    const btn = document.getElementById("copyPromptBtn");
    btn.textContent = "✓ Copied!";
    setTimeout(() => {
      btn.textContent = "Copy Prompt";
    }, 1800);
  });
});