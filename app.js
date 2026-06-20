// AURA MENTOR - APPLICATION LOGIC app.js

// --- DATABASE: AI CAREER PATHS & JOBS ---
const CAREER_TAXONOMY = {
  "agentic_engineer": {
    code: "AWE-2026",
    name: "Agentic Workflow Engineer",
    desc: "Specialist in designing autonomous multi-agent systems, memory architectures, cognitive loops, and integrating tool-use models into existing software ecosystems.",
    baseHours: 180,
    gaps: [
      { name: "Multi-Agent Frameworks (LangGraph, CrewAI)", pct: 85 },
      { name: "Vector Databases & Hybrid RAG Pipelines", pct: 70 },
      { name: "Cognitive State Machines & Memory Systems", pct: 90 },
      { name: "LLM Orchestration & Prompt Routing", pct: 60 }
    ],
    phases: [
      {
        num: "01",
        title: "LLM Foundations & Prompt Routing",
        desc: "Master system prompts, tool call routing, JSON structured outputs, and local models orchestration using Ollama and vLLM.",
        skills: ["System Prompting", "JSON Mode", "Ollama", "Tool Calling"],
        ratio: 0.25
      },
      {
        num: "02",
        title: "Memory & Cognitive State Machines",
        desc: "Design stateful agents that maintain long-term memory, vector DB retrieval buffers, and dynamic message histories.",
        skills: ["Pinecone/Chroma", "Hybrid Search", "Short-term Memory", "State Graph"],
        ratio: 0.25
      },
      {
        num: "03",
        title: "Multi-Agent Collaboration Networks",
        desc: "Implement hierarchical agent networks, consensus voting protocols, and human-in-the-loop validation patterns.",
        skills: ["LangGraph", "CrewAI", "Supervisor Pattern", "HITL Loops"],
        ratio: 0.30
      },
      {
        num: "04",
        title: "Agent Deployment & Evals",
        desc: "Build production microservices for agents, implement cost-tracking metrics, and evaluate agent drift using Ragas.",
        skills: ["FastAPI", "LangSmith", "Cost Budgets", "Ragas Evals"],
        ratio: 0.20
      }
    ],
    searchQueries: {
      linkedin: '("Agentic Engineer" OR "LangGraph" OR "CrewAI" OR "AI Agent Developer") AND "Python"',
      naukri: "AI Agent Developer LangGraph CrewAI Python"
    },
    mockJobs: [
      {
        title: "Lead AI Agent Architect",
        company: "Vortex Labs",
        platform: "linkedin",
        match: 94,
        location: "Bengaluru, IN (Hybrid)",
        salary: "₹28L - ₹42L",
        summary: "Join our core team building autonomous code generation agents. You will design multi-agent communication schemes and state-graph routines.",
        link: "https://www.linkedin.com/jobs/search/?keywords=LangGraph%20CrewAI%20Python"
      },
      {
        title: "Senior Agentic Software Engineer",
        company: "Accenture AI",
        platform: "naukri",
        match: 88,
        location: "Mumbai, IN",
        salary: "₹18L - ₹30L",
        summary: "Develop workflow orchestration services using LLM agents for enterprise client automation. Strong backend python and vector DB experience required.",
        link: "https://www.naukri.com/jobs-in-india?keyword=langgraph%20crewai%20python"
      }
    ]
  },
  "mlops_architect": {
    code: "MLA-2026",
    name: "MLOps & Deployments Architect",
    desc: "Responsible for model fine-tuning deployment pipeline, high-throughput inference serving, GPU resource orchestration, and LLM monitoring.",
    baseHours: 240,
    gaps: [
      { name: "Inference Engines (vLLM, Triton Server)", pct: 95 },
      { name: "GPU Memory Management & Quantization", pct: 90 },
      { name: "Continuous Tuning Pipelines (LoRA, PEFT)", pct: 80 },
      { name: "Model Guardrails & Safety Monitoring", pct: 75 }
    ],
    phases: [
      {
        num: "01",
        title: "High-Throughput Inference Serving",
        desc: "Configure high-performance serving backends with vLLM, HuggingFace TGI, and Triton Inference Server. Optimize token throughput.",
        skills: ["vLLM", "Triton Server", "Speculative Decoding", "Batching"],
        ratio: 0.25
      },
      {
        num: "02",
        title: "Model Quantization & GPU Optimization",
        desc: "Convert weights to AWQ, GPTQ, and GGUF profiles. Profile GPU memory allocations (VRAM, KV cache budgets).",
        skills: ["AWQ/GPTQ", "GGUF", "VRAM Profiling", "DeepSpeed"],
        ratio: 0.25
      },
      {
        num: "03",
        title: "PEFT & Fine-Tuning Orchestration",
        desc: "Deploy automated dataset preprocessing pipelines and schedule LoRA/QLoRA training runs using Ray or Kubernetes.",
        skills: ["PEFT/LoRA", "HuggingFace Accelerate", "Ray Train", "Kubeflow"],
        ratio: 0.30
      },
      {
        num: "04",
        title: "LLM Security, Evals & Guardrails",
        desc: "Establish safety guardrails (LlamaGuard, NeMo Guardrails) and continuous metrics dashboard tracking latency and cost.",
        skills: ["NeMo Guardrails", "LlamaGuard", "Prometheus", "Grafana Dash"],
        ratio: 0.20
      }
    ],
    searchQueries: {
      linkedin: '("MLOps Engineer" OR "LLMOps" OR "Machine Learning Platform Engineer") AND ("vLLM" OR "Triton")',
      naukri: "MLOps Engineer LLMOps vLLM Triton Kubernetes"
    },
    mockJobs: [
      {
        title: "Principal MLOps Engineer (LLM Platforms)",
        company: "Intellecto AI",
        platform: "linkedin",
        match: 96,
        location: "Hyderabad, IN (Remote)",
        salary: "₹35L - ₹55L",
        summary: "Build internal developer platform for model fine-tuning and hosting. Orchestrate dynamic GPU partitioning on H100 pods.",
        link: "https://www.linkedin.com/jobs/search/?keywords=MLOps%20LLMOps%20vLLM%20Triton"
      },
      {
        title: "GenAI Infrastructure Engineer",
        company: "TCS Research",
        platform: "naukri",
        match: 91,
        location: "Pune, IN",
        salary: "₹20L - ₹32L",
        summary: "Optimize open-source model inference serving and construct continuous evaluation pipelines. Kubernetes expertise mandatory.",
        link: "https://www.naukri.com/jobs-in-india?keyword=mlops%20llmops%20vllm"
      }
    ]
  },
  "genai_fullstack": {
    code: "GFA-2026",
    name: "GenAI Fullstack Developer",
    desc: "Focuses on premium AI user interfaces, real-time streaming sockets, serverless orchestration, semantic search visualizers, and prompt tuning.",
    baseHours: 150,
    gaps: [
      { name: "Real-time Streaming & WebSockets", pct: 75 },
      { name: "Frontend AI Integrations (Vercel AI SDK)", pct: 85 },
      { name: "Serverless LLM Middleware", pct: 70 },
      { name: "Vector Database Integrations & UI Visualizers", pct: 60 }
    ],
    phases: [
      {
        num: "01",
        title: "Streaming API & Serverless Middleware",
        desc: "Create Node.js or Python endpoints that stream chunked tokens utilizing Server-Sent Events (SSE).",
        skills: ["Server-Sent Events", "FastAPI / NextJS", "Node Streams", "Vercel AI"],
        ratio: 0.25
      },
      {
        num: "02",
        title: "Dynamic AI UI Components",
        desc: "Build chat interfaces, streaming Markdown renders, inline autocomplete cards, and collapsible system prompt sheets.",
        skills: ["Streaming Renders", "Markdown Parser", "Autocomplete UI", "Skeleton Loading"],
        ratio: 0.25
      },
      {
        num: "03",
        title: "Search UI & RAG Integrations",
        desc: "Design search input cards linked to semantic vector DB matches, highlighting text citation fragments.",
        skills: ["Hybrid Search UI", "Citations System", "Metadata Filters", "ChromaDB"],
        ratio: 0.30
      },
      {
        num: "04",
        title: "User Experience Tuning & Fallbacks",
        desc: "Configure optimistic UI state updates, network retry animations, and fallback prompts when rate limits strike.",
        skills: ["Optimistic UI", "Rate Limit UX", "Prompt Fallbacks", "Analytics Logging"],
        ratio: 0.20
      }
    ],
    searchQueries: {
      linkedin: '("Full Stack Engineer" OR "Frontend Developer") AND ("Generative AI" OR "Vercel AI" OR "LangChain")',
      naukri: "Full Stack Developer Generative AI LangChain Vercel AI React"
    },
    mockJobs: [
      {
        title: "Frontend Generative AI Engineer",
        company: "Stripe AI",
        platform: "linkedin",
        match: 92,
        location: "Bengaluru, IN",
        salary: "₹30L - ₹45L",
        summary: "Develop interactive dashboards for visual LLM model tuning and deployment pipelines. Expert Javascript/React skill is critical.",
        link: "https://www.linkedin.com/jobs/search/?keywords=Frontend%20Generative%20AI%20Engineer"
      },
      {
        title: "Full Stack GenAI Developer",
        company: "Cognizant Digital",
        platform: "naukri",
        match: 89,
        location: "Chennai, IN",
        salary: "₹15L - ₹25L",
        summary: "Implement chat and search integrations over internal enterprise directories. Work directly with FastAPI backends and modern React clients.",
        link: "https://www.naukri.com/jobs-in-india?keyword=full%20stack%20genai%20developer"
      }
    ]
  },
  "llm_core_engineer": {
    code: "LCE-2026",
    name: "LLM Research & Fine-Tuning Specialist",
    desc: "Deep specialist focused on pre-training adjustments, architectural alterations, model alignment (RLHF/DPO), evaluation pipelines, and custom tokenizer pipelines.",
    baseHours: 320,
    gaps: [
      { name: "Alignment Techniques (DPO, KTO, PPO)", pct: 98 },
      { name: "Custom Tokenizer Training & Analysis", pct: 85 },
      { name: "Distributed GPU Training Systems (FSDP)", pct: 90 },
      { name: "Evaluation benchmark design (MMLU, GSM8k)", pct: 80 }
    ],
    phases: [
      {
        num: "01",
        title: "Data Curation & Tokenization",
        desc: "Construct high-quality deduplicated training sets. Train custom BPE/SentencePiece tokenizers suited for domain tasks.",
        skills: ["Deduplication", "SentencePiece", "BPE Tokenizer", "Data Filtering"],
        ratio: 0.20
      },
      {
        num: "02",
        title: "Distributed Training Mechanics",
        desc: "Manage multi-GPU memory limits. Implement PyTorch FSDP, DeepSpeed Stage 3, and Megatron-LM layouts.",
        skills: ["PyTorch FSDP", "DeepSpeed 3", "Megatron-LM", "VRAM Overheads"],
        ratio: 0.30
      },
      {
        num: "03",
        title: "Post-Training Alignment",
        desc: "Perform model instruction-tuning and alignment optimization using Direct Preference Optimization (DPO) and DPO variants.",
        skills: ["DPO Alignment", "KTO Objective", "PPO / RLHF", "SFT Training"],
        ratio: 0.30
      },
      {
        num: "04",
        title: "Model Validation & Benchmarks",
        desc: "Run complete evaluation pipelines targeting GSM8k, HumanEval, and MMLU. Detect hallucination indices.",
        skills: ["Evaluation Pipelines", "HumanEval Testing", "MMLU Setup", "Hallucination Evals"],
        ratio: 0.20
      }
    ],
    searchQueries: {
      linkedin: '("LLM Engineer" OR "Machine Learning Researcher" OR "Fine-Tuning Specialist") AND "PyTorch"',
      naukri: "LLM Engineer Machine Learning Researcher Fine Tuning PyTorch Deep Learning"
    },
    mockJobs: [
      {
        title: "LLM Fine-Tuning Researcher",
        company: "Sarvam AI",
        platform: "linkedin",
        match: 97,
        location: "Bengaluru, IN (Onsite)",
        salary: "₹45L - ₹75L",
        summary: "Develop custom indic-language base models. Experience training tokenizers and performing distributed DPO alignment on large GPU clusters is required.",
        link: "https://www.linkedin.com/jobs/search/?keywords=Sarvam%20AI%20Fine-Tuning"
      },
      {
        title: "LLM Core Specialist",
        company: "Ola Krutrim",
        platform: "naukri",
        match: 95,
        location: "Bengaluru, IN",
        salary: "₹35L - ₹60L",
        summary: "Design and implement architectural modifications to standard transformer decoder layers. High-level PyTorch wizardry required.",
        link: "https://www.naukri.com/jobs-in-india?keyword=llm%20core%20engineer%20pytorch"
      }
    ]
  }
};

// --- QUESTIONNAIRE DATA ---
const WIZARD_STEPS = [
  {
    title: "Select Coding Base",
    field: "base",
    options: [
      { value: "backend", title: "Backend Systems", desc: "Expert in Python, Node.js, Go, or Java. High focus on APIs, DBs, and architecture." },
      { value: "frontend", title: "Frontend & Interfaces", desc: "Expert in React, Vue, typescript, or CSS. Builds interactive, reactive client interfaces." },
      { value: "data_devops", title: "Data & Infrastructure", desc: "Expert in pipelines, databases, Docker, CI/CD, cloud, or system operations." },
      { value: "mobile_embedded", title: "Mobile & Embedded Platforms", desc: "Expert in Android, iOS, C++, or systems programming." }
    ]
  },
  {
    title: "Current Experience Level",
    field: "exp",
    options: [
      { value: "junior", title: "Junior Engineer (1-3 yrs)", desc: "Comfortable with syntax, building features, and learning patterns." },
      { value: "mid", title: "Mid-Level Engineer (3-6 yrs)", desc: "Owns features end-to-end, writes clean code, familiar with design patterns." },
      { value: "senior_lead", title: "Senior / Lead (6+ yrs)", desc: "Architects systems, mentors team members, aligns technology to business strategy." }
    ]
  },
  {
    title: "Target AI Specialization",
    field: "target",
    options: [
      { value: "agentic", title: "Autonomous Agents & cognitive loops", desc: "Build multi-agent pipelines, RAG backends, and app-level AI systems." },
      { value: "mlops", title: "MLOps & Deployments", desc: "Deploy models at scale, manage GPU allocation, and monitor performance." },
      { value: "llm_core", title: "LLM Core & Pre-training / Fine-tuning", desc: "Fine-tune models, perform alignments (DPO/RLHF), build tokenizer layers." }
    ]
  },
  {
    title: "Weekly Time Budget",
    field: "hours",
    options: [
      { value: "5", title: "Steady (5 hrs / week)", desc: "Consistent learning alongside heavy work schedule." },
      { value: "15", title: "Balanced (15 hrs / week)", desc: "Moderate effort, committing weekends and some weekday evenings." },
      { value: "30", title: "Accelerated (30 hrs / week)", desc: "Dedicated conversion focus. Perfect for transitional sabbaticals." }
    ]
  }
];

// --- APP STATE ---
let currentStepIdx = 0;
let userAnswers = {};
let selectedRoleSpec = null;
let currentPlatform = "linkedin"; // 'linkedin' or 'naukri'
let chatHistory = [
  { role: "assistant", content: "Welcome to Aura Mentor. Complete the specification questionnaire to configure your target career transition blueprint. I will guide you with dynamic advice based on your selection." }
];

// --- DOM ELEMENTS ---
const heroSec = document.getElementById("hero-sec");
const wizardSec = document.getElementById("wizard-sec");
const dashboardSec = document.getElementById("dashboard-sec");

const btnStartAssess = document.getElementById("btn-start-assess");
const btnReconfigure = document.getElementById("btn-reconfigure");

const wizardStepTitle = document.getElementById("wizard-step-title");
const wizardBody = document.getElementById("wizard-body");
const wizardProgress = document.getElementById("wizard-progress");
const wizardPrevBtn = document.getElementById("wizard-prev-btn");
const wizardNextBtn = document.getElementById("wizard-next-btn");

// Dashboard Elements
const dashSpecCode = document.getElementById("dash-spec-code");
const dashRoleName = document.getElementById("dash-role-name");
const dashRoleDesc = document.getElementById("dash-role-desc");
const dashGapBars = document.getElementById("dash-gap-bars");
const dashTotalDuration = document.getElementById("dash-total-duration");
const dashCompletionDate = document.getElementById("dash-completion-date");
const dashHoursInput = document.getElementById("dash-hours-input");
const dashHoursVal = document.getElementById("dash-hours-val");
const dashTimelinePhases = document.getElementById("dash-timeline-phases");
const dashJobDeck = document.getElementById("dash-job-deck");
const btnSearchLinkedin = document.getElementById("btn-search-linkedin");
const btnSearchNaukri = document.getElementById("btn-search-naukri");

// Chat Elements
const chatBubble = document.getElementById("chat-bubble");
const chatOverlay = document.getElementById("chat-overlay");
const chatClose = document.getElementById("chat-close");
const chatBody = document.getElementById("chat-body");
const chatInput = document.getElementById("chat-input");
const chatSend = document.getElementById("chat-send");

// --- INITIALIZATION ---
window.addEventListener("DOMContentLoaded", () => {
  setupEventListeners();
  initSettingsModal();
});

function setupEventListeners() {
  // Start Wizard
  btnStartAssess.addEventListener("click", () => {
    heroSec.classList.add("hidden");
    wizardSec.classList.remove("hidden");
    currentStepIdx = 0;
    userAnswers = {};
    renderWizardStep();
  });

  // Reconfigure button
  btnReconfigure.addEventListener("click", () => {
    dashboardSec.classList.add("hidden");
    wizardSec.classList.remove("hidden");
    currentStepIdx = 0;
    userAnswers = {};
    renderWizardStep();
  });

  // Prev / Next step
  wizardPrevBtn.addEventListener("click", () => {
    if (currentStepIdx > 0) {
      currentStepIdx--;
      renderWizardStep();
    }
  });

  wizardNextBtn.addEventListener("click", () => {
    // Validate choice
    const stepConfig = WIZARD_STEPS[currentStepIdx];
    if (!userAnswers[stepConfig.field]) {
      alert("Please select an option to proceed.");
      return;
    }

    if (currentStepIdx < WIZARD_STEPS.length - 1) {
      currentStepIdx++;
      renderWizardStep();
    } else {
      // Complete Wizard
      processRecommendation();
    }
  });

  // Hours Slider in Dashboard
  dashHoursInput.addEventListener("input", (e) => {
    const hours = parseInt(e.target.value);
    dashHoursVal.textContent = `${hours} HRS / WK`;
    userAnswers.hours = hours;
    recalculateTimeline();
  });

  // Platform Tabs Switcher
  const tabButtons = document.querySelectorAll(".platform-tabs .tab-btn");
  tabButtons.forEach(btn => {
    btn.addEventListener("click", (e) => {
      tabButtons.forEach(b => b.classList.remove("active"));
      const targetBtn = e.currentTarget;
      targetBtn.classList.add("active");
      currentPlatform = targetBtn.getAttribute("data-platform");
      renderMockJobs();
    });
  });

  // Concierge Chat toggle
  chatBubble.addEventListener("click", () => {
    chatOverlay.classList.toggle("hidden");
    const badge = chatBubble.querySelector(".bubble-notification");
    if (badge) badge.remove(); // Remove notification on open
  });

  chatClose.addEventListener("click", () => {
    chatOverlay.classList.add("hidden");
  });

  chatSend.addEventListener("click", handleUserChatInput);
  chatInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") handleUserChatInput();
  });
}

// --- WIZARD RENDER LOGIC ---
function renderWizardStep() {
  const step = WIZARD_STEPS[currentStepIdx];
  wizardStepTitle.textContent = step.title;
  
  // Update indicator
  const stepNumEl = document.querySelector(".step-num");
  stepNumEl.textContent = String(currentStepIdx + 1).padStart(2, '0');
  
  // Progress fill
  const progressPct = ((currentStepIdx + 1) / WIZARD_STEPS.length) * 100;
  wizardProgress.style.width = `${progressPct}%`;

  // Toggle prev button visibility
  if (currentStepIdx === 0) {
    wizardPrevBtn.classList.add("hidden");
  } else {
    wizardPrevBtn.classList.remove("hidden");
  }

  // Update Next button label
  if (currentStepIdx === WIZARD_STEPS.length - 1) {
    wizardNextBtn.innerHTML = `<span>CREATE PROFILE</span> <i data-lucide="check"></i>`;
  } else {
    wizardNextBtn.innerHTML = `<span>NEXT</span> <i data-lucide="arrow-right"></i>`;
  }

  // Render option nodes
  wizardBody.innerHTML = "";
  const grid = document.createElement("div");
  grid.className = "options-grid";

  step.options.forEach(opt => {
    const card = document.createElement("div");
    card.className = `option-card ${userAnswers[step.field] === opt.value ? 'selected' : ''}`;
    
    card.innerHTML = `
      <div class="option-radio"></div>
      <div class="option-details">
        <span class="option-title">${opt.title}</span>
        <span class="option-desc">${opt.desc}</span>
      </div>
    `;

    card.addEventListener("click", () => {
      // Select option
      const currentSelected = grid.querySelector(".option-card.selected");
      if (currentSelected) currentSelected.classList.remove("selected");
      
      card.classList.add("selected");
      userAnswers[step.field] = opt.value;
    });

    grid.appendChild(card);
  });

  wizardBody.appendChild(grid);
  lucide.createIcons();
}

// --- RECOMMENDATION LOGIC ---
let loaderTimerInterval = null;

function processRecommendation() {
  const compileTimeMs = 3000;
  
  // Show premium loading spinner with countdown timer
  wizardBody.innerHTML = `
    <div class="loader-wrapper">
      <div class="nexa-spinner"></div>
      <span class="loader-txt">Calibrating transition specifications...</span>
      <span class="loader-time" id="loader-time">Time remaining: 3.0s</span>
    </div>
  `;
  wizardNextBtn.disabled = true;
  wizardPrevBtn.disabled = true;

  const loadingStart = Date.now();
  const timerElement = document.getElementById("loader-time");
  
  if (loaderTimerInterval) {
    clearInterval(loaderTimerInterval);
  }
  
  loaderTimerInterval = setInterval(() => {
    const elapsedMs = Date.now() - loadingStart;
    const remainingMs = Math.max(0, compileTimeMs - elapsedMs);
    const remainingSeconds = (remainingMs / 1000).toFixed(1);
    if (timerElement) {
      timerElement.textContent = `Time remaining: ${remainingSeconds}s`;
    }
  }, 100);

  setTimeout(() => {
    if (loaderTimerInterval) {
      clearInterval(loaderTimerInterval);
      loaderTimerInterval = null;
    }
    wizardNextBtn.disabled = false;
    wizardPrevBtn.disabled = false;

    // Pick profile based on inputs
    const base = userAnswers.base;
    const target = userAnswers.target;
    
    let pickedKey = "agentic_engineer";
    if (target === "mlops") {
      pickedKey = "mlops_architect";
    } else if (target === "llm_core") {
      pickedKey = "llm_core_engineer";
    } else {
      // Default / Agentic Target
      if (base === "frontend") {
        pickedKey = "genai_fullstack"; // Match frontend baseline to UI stack
      } else {
        pickedKey = "agentic_engineer";
      }
    }

    selectedRoleSpec = CAREER_TAXONOMY[pickedKey];

    // Load initial hours into the slider
    const hours = parseInt(userAnswers.hours) || 15;
    if (dashHoursInput) {
      dashHoursInput.value = hours;
    }
    if (dashHoursVal) {
      dashHoursVal.textContent = `${hours} HRS / WK`;
    }

    // Render dashboard components
    renderDashboard();

    // Show dashboard and hide wizard
    wizardSec.classList.add("hidden");
    dashboardSec.classList.remove("hidden");
    
    // Auto-scroll to dashboard top
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Send a welcoming bot message about their specific role
    triggerBotSpecWelcome(selectedRoleSpec.name);
  }, compileTimeMs);
}

// --- DASHBOARD RENDER LOGIC ---
function renderDashboard() {
  if (!selectedRoleSpec) return;

  // Header Details
  dashSpecCode.textContent = `SPEC: ${selectedRoleSpec.code}-${userAnswers.exp.toUpperCase()}`;
  dashRoleName.textContent = selectedRoleSpec.name;
  dashRoleDesc.textContent = selectedRoleSpec.desc;

  // Render Gaps
  dashGapBars.innerHTML = "";
  selectedRoleSpec.gaps.forEach(gap => {
    // Calculate gap percentage adjust depending on experience
    let adjustedPct = gap.pct;
    if (userAnswers.exp === "junior") adjustedPct = Math.min(100, gap.pct + 10);
    if (userAnswers.exp === "senior_lead") adjustedPct = Math.max(10, gap.pct - 15);

    const gapItem = document.createElement("div");
    gapItem.className = "gap-item";
    gapItem.innerHTML = `
      <div class="gap-label-row">
        <span class="gap-label">${gap.name}</span>
        <span class="gap-percentage">${adjustedPct}% Gap</span>
      </div>
      <div class="gap-bar-bg">
        <div class="gap-bar-fill" style="width: ${adjustedPct}%"></div>
      </div>
    `;
    dashGapBars.appendChild(gapItem);
  });

  // Calculate timeline variables
  recalculateTimeline();

  // Render Platform Jobs
  renderMockJobs();

  // Configure Launch Buttons (LinkedIn & Naukri)
  setupLaunchSearchLinks();

  // Render Evaluation Metrics
  renderSummaryEvaluation();
}

function recalculateTimeline() {
  if (!selectedRoleSpec) return;

  const hoursPerWeek = parseInt(userAnswers.hours) || 15;
  
  // Total hours required adjusting for experience
  let totalRequiredHours = selectedRoleSpec.baseHours;
  if (userAnswers.exp === "junior") totalRequiredHours = Math.round(selectedRoleSpec.baseHours * 1.3);
  if (userAnswers.exp === "senior_lead") totalRequiredHours = Math.round(selectedRoleSpec.baseHours * 0.85);

  let totalWeeks = Math.ceil(totalRequiredHours / hoursPerWeek);
  
  // Ensure totalWeeks is at least equal to the number of phases, so each phase gets at least 1 week
  const numPhases = selectedRoleSpec.phases.length;
  if (totalWeeks < numPhases) {
    totalWeeks = numPhases;
  }
  dashTotalDuration.textContent = `${totalWeeks} WEEKS`;

  // Target date estimation
  const currentDate = new Date();
  currentDate.setDate(currentDate.getDate() + (totalWeeks * 7));
  const dateOptions = { month: 'short', year: 'numeric' };
  dashCompletionDate.textContent = currentDate.toLocaleDateString('en-US', dateOptions);

  // Distribute totalWeeks across phases according to their ratio to ensure sum(phaseWeeks) === totalWeeks
  let phaseWeeksAllocated = [];
  let allocatedSum = 0;
  let fractions = [];

  selectedRoleSpec.phases.forEach((phase, index) => {
    const rawWeeks = totalWeeks * phase.ratio;
    const floorWeeks = Math.floor(rawWeeks);
    const initialWeeks = Math.max(1, floorWeeks);
    phaseWeeksAllocated.push(initialWeeks);
    allocatedSum += initialWeeks;

    fractions.push({
      index: index,
      fraction: rawWeeks - initialWeeks
    });
  });

  let remainingWeeks = totalWeeks - allocatedSum;
  if (remainingWeeks > 0) {
    // Sort fractions descending to give remaining weeks to phases with largest fractional parts
    fractions.sort((a, b) => b.fraction - a.fraction);
    for (let i = 0; i < remainingWeeks; i++) {
      const idx = fractions[i % numPhases].index;
      phaseWeeksAllocated[idx]++;
    }
  } else if (remainingWeeks < 0) {
    // Subtract weeks if we over-allocated, keeping them at >= 1
    fractions.sort((a, b) => a.fraction - b.fraction);
    let toSubtract = Math.abs(remainingWeeks);
    for (let i = 0; i < fractions.length && toSubtract > 0; i++) {
      const idx = fractions[i].index;
      if (phaseWeeksAllocated[idx] > 1) {
        phaseWeeksAllocated[idx]--;
        toSubtract--;
      }
    }
  }

  // Render Timeline Nodes
  dashTimelinePhases.innerHTML = "";
  let weekAccumulator = 0;

  selectedRoleSpec.phases.forEach((phase, index) => {
    const phaseWeeks = phaseWeeksAllocated[index];
    const startWeek = weekAccumulator + 1;
    const endWeek = weekAccumulator + phaseWeeks;
    weekAccumulator += phaseWeeks;

    const card = document.createElement("div");
    card.className = "timeline-phase-card";
    
    let skillsTags = phase.skills.map(s => `<span class="skill-tag">${s}</span>`).join("");

    card.innerHTML = `
      <div class="timeline-node"></div>
      <div class="phase-inner">
        <div class="phase-meta">
          <span class="phase-num">PHASE ${phase.num}</span>
          <span class="phase-duration">Weeks ${startWeek} - ${endWeek} (${phaseWeeks} wks)</span>
        </div>
        <h3 class="phase-title">${phase.title}</h3>
        <p class="phase-desc">${phase.desc}</p>
        <div class="skills-list">
          ${skillsTags}
        </div>
      </div>
    `;

    dashTimelinePhases.appendChild(card);
  });
}

function renderMockJobs() {
  if (!selectedRoleSpec) return;

  dashJobDeck.innerHTML = "";
  const filteredJobs = selectedRoleSpec.mockJobs.filter(j => j.platform === currentPlatform);

  if (filteredJobs.length === 0) {
    dashJobDeck.innerHTML = `<div class="glass-panel text-center padding-20" style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-secondary);">No premium partner acquisitions listed. Launch live search.</div>`;
    return;
  }

  filteredJobs.forEach(job => {
    const jobCard = document.createElement("div");
    jobCard.className = "job-card glass-panel";
    
    // Platforms Icon
    const platIcon = currentPlatform === "linkedin" ? "linkedin" : "briefcase";
    const logoSymbol = currentPlatform === "linkedin" ? "in" : "N";

    jobCard.innerHTML = `
      <div class="job-card-header">
        <div class="company-logo-placeholder">${logoSymbol}</div>
        <span class="match-gauge">${job.match}% MATCH</span>
      </div>
      <div class="job-identity">
        <h3 class="job-title">${job.title}</h3>
        <span class="company-name">${job.company}</span>
      </div>
      <div class="job-details-meta">
        <div class="meta-item"><i data-lucide="map-pin" style="width: 14px; height: 14px;"></i> <span>${job.location}</span></div>
        <div class="meta-item"><i data-lucide="wallet" style="width: 14px; height: 14px;"></i> <span>${job.salary}</span></div>
      </div>
      <p class="job-summary">${job.summary}</p>
      
      <div class="job-card-footer">
        <span class="salary-range">${job.salary}</span>
        <button class="nexa-btn btn-primary apply-button-trigger" data-title="${job.title}" data-company="${job.company}">
          <span>APPLY SPEC</span>
          <i data-lucide="arrow-up-right" style="width: 12px; height: 12px;"></i>
        </button>
      </div>
    `;

    // Apply Button Chat Trigger
    const btnApply = jobCard.querySelector(".apply-button-trigger");
    btnApply.addEventListener("click", () => {
      triggerApplyRecruiterFlow(job.title, job.company);
    });

    dashJobDeck.appendChild(jobCard);
  });

  lucide.createIcons();
}

function setupLaunchSearchLinks() {
  if (!selectedRoleSpec) return;

  // Build target query links
  const queries = selectedRoleSpec.searchQueries;

  // LinkedIn Link Formulation
  const liBase = "https://www.linkedin.com/jobs/search/?";
  const liParams = new URLSearchParams({
    keywords: queries.linkedin,
    location: "India",
    f_TPR: "r2592000" // Past month
  });
  btnSearchLinkedin.href = liBase + liParams.toString();

  // Naukri Link Formulation
  const nkBase = "https://www.naukri.com/jobs-in-india?";
  const nkParams = new URLSearchParams({
    keyword: queries.naukri
  });
  btnSearchNaukri.href = nkBase + nkParams.toString();
}

// --- BOT CHAT LOGIC ---
function triggerBotSpecWelcome(roleName) {
  chatOverlay.classList.remove("hidden");
  
  // Bot message
  const msg = `Your profile compilation is complete! I've loaded the **${roleName}** curriculum into your timeline dashboard. Notice that your timeline adapts as you slide the hours slider. How can I help you customize this learning schedule further?`;
  
  appendBotMessage(msg);
}

function triggerApplyRecruiterFlow(jobTitle, company) {
  chatOverlay.classList.remove("hidden");
  
  const welcomeMsg = `You've initiated a specification match for **${jobTitle}** at **${company}**! I'm preparing your credential sheet. 
  
  Here are 3 critical talking points to include in your message to the hiring manager:
  1. Mention your current baseline background in software engineering and how that grounds your AI design.
  2. Highlight the specific learning roadmap phases you're actively executing (e.g. LangGraph agents, Triton serving).
  3. Propose a short system design review of their target product pipeline.
  
  Would you like me to draft a LinkedIn direct outreach script for this listing?`;

  appendBotMessage(welcomeMsg);
}

async function handleUserChatInput() {
  const queryText = chatInput.value.trim();
  if (!queryText) return;

  // Append user message
  appendUserMessage(queryText);
  chatInput.value = "";

  const apiKey = localStorage.getItem("aura_mentor_openrouter_key");
  showTypingIndicator();

  if (apiKey) {
    // OpenRouter (Configured Key)
    try {
      const reply = await fetchOpenRouterResponse(queryText);
      removeTypingIndicator();
      appendBotMessage(reply);
    } catch (error) {
      removeTypingIndicator();
      appendBotMessage(`Error: ${error.message}`);
    }
  } else if (typeof puter !== "undefined") {
    // Puter.js Keyless AI Fallback (Real AI!)
    try {
      const reply = await fetchPuterAIResponse(queryText);
      removeTypingIndicator();
      appendBotMessage(reply);
    } catch (error) {
      console.warn("Puter AI failed, falling back to local rules:", error);
      // Hard fallback to local rule-based response
      setTimeout(() => {
        removeTypingIndicator();
        const reply = generateBotResponse(queryText);
        appendBotMessage(reply + "<br><br>*(Note: Keyless AI service was unavailable, showing static response)*");
      }, 1000);
    }
  } else {
    // Local Rule-Based Fallback
    setTimeout(() => {
      removeTypingIndicator();
      const reply = generateBotResponse(queryText);
      appendBotMessage(reply);
    }, 1000);
  }
}

function appendUserMessage(text) {
  chatHistory.push({ role: "user", content: text });
  const div = document.createElement("div");
  div.className = "chat-msg user";
  div.textContent = text;
  chatBody.appendChild(div);
  chatBody.scrollTop = chatBody.scrollHeight;
}

function appendBotMessage(text) {
  chatHistory.push({ role: "assistant", content: text });
  const div = document.createElement("div");
  div.className = "chat-msg bot";
  // Convert newlines to HTML breaks
  div.innerHTML = text.replace(/\n/g, "<br>");
  chatBody.appendChild(div);
  chatBody.scrollTop = chatBody.scrollHeight;
}

function generateBotResponse(input) {
  const text = input.toLowerCase();
  
  if (text.includes("script") || text.includes("outreach") || text.includes("message")) {
    const role = selectedRoleSpec ? selectedRoleSpec.name : "AI Architect";
    return `Here is a custom outreach message draft you can copy/paste:
    
    "Hi [Hiring Manager Name], I saw your active listing for the ${role} position. I come from a strong backend engineering baseline, and am currently executing an accelerated career track specializing in multi-agent workflows, vector index schemas, and deployment safety structures. I would love to connect and share how my background maps directly to your pipeline requirements. Best regards!"`;
  }

  if (text.includes("naukri") || text.includes("linkedin")) {
    return "Clicking the 'Launch' buttons in the active acquisitions segment will open queries directly on LinkedIn and Naukri. The queries are crafted with Boolean statements tailored to your target spec (like OR / AND operators for tool chains) to exclude generic front-end or basic coding listings.";
  }

  if (text.includes("time") || text.includes("hours") || text.includes("weeks")) {
    return "You can configure your target timeline by dragging the weekly hour slider in the Acceleration Schedule panel. The timeline phases and weeks scale dynamically to ensure you cover all necessary transition components.";
  }

  if (text.includes("hello") || text.includes("hi")) {
    return "Hello! I am your Aura Consultant. Ask me anything about your career transition curriculum, how your experience level impacts the gap percentage, or how to launch custom job searches.";
  }

  return "I've logged that query. We recommend starting with Phase 1 of your timeline and building a simple tool-calling script. Let me know if you want study references or books for your active phase!";
}

// --- SUMMARY EVALUATION RENDERING ---
function renderSummaryEvaluation() {
  const base = userAnswers.base || "backend";
  const exp = userAnswers.exp || "mid";
  const target = userAnswers.target || "agentic";

  // 1. Calculate Scores
  let sweScore = 50;
  if (base === "backend" || base === "frontend") {
    sweScore = exp === "senior_lead" ? 90 : (exp === "mid" ? 75 : 55);
  } else if (base === "mobile_embedded") {
    sweScore = exp === "senior_lead" ? 85 : (exp === "mid" ? 70 : 50);
  } else {
    sweScore = exp === "senior_lead" ? 80 : (exp === "mid" ? 65 : 45);
  }

  let mathScore = 10;
  if (target === "llm_core") {
    mathScore = exp === "senior_lead" ? 40 : (exp === "mid" ? 25 : 15);
  } else if (target === "mlops") {
    mathScore = exp === "senior_lead" ? 30 : (exp === "mid" ? 20 : 12);
  } else {
    mathScore = exp === "senior_lead" ? 20 : (exp === "mid" ? 15 : 8);
  }

  let archScore = 15;
  if (target === "agentic") {
    archScore = exp === "senior_lead" ? 35 : (exp === "mid" ? 22 : 12);
  } else if (target === "llm_core") {
    archScore = exp === "senior_lead" ? 28 : (exp === "mid" ? 18 : 10);
  } else {
    archScore = exp === "senior_lead" ? 20 : (exp === "mid" ? 12 : 5);
  }

  let opsScore = 15;
  if (base === "data_devops") {
    opsScore = exp === "senior_lead" ? 85 : (exp === "mid" ? 70 : 45);
  } else if (target === "mlops") {
    opsScore = exp === "senior_lead" ? 60 : (exp === "mid" ? 45 : 25);
  } else {
    opsScore = exp === "senior_lead" ? 40 : (exp === "mid" ? 25 : 15);
  }

  // 2. Set Gauge percentages
  const gauges = [
    { id: "gauge-swe", valId: "gauge-val-swe", score: sweScore },
    { id: "gauge-math", valId: "gauge-val-math", score: mathScore },
    { id: "gauge-arch", valId: "gauge-val-arch", score: archScore },
    { id: "gauge-ops", valId: "gauge-val-ops", score: opsScore }
  ];

  gauges.forEach(g => {
    const el = document.getElementById(g.id);
    const valEl = document.getElementById(g.valId);
    if (el) el.style.setProperty("--percent", g.score);
    if (valEl) valEl.textContent = `${g.score}%`;
  });

  // 3. Generate Advantages and Gaps based on baseline stack
  const advantagesList = document.getElementById("eval-strengths-list");
  const gapsList = document.getElementById("eval-gaps-list");
  
  if (advantagesList && gapsList) {
    advantagesList.innerHTML = "";
    gapsList.innerHTML = "";

    const baselineData = {
      backend: {
        advantages: [
          "Excellent baseline understanding of multi-tiered API architectures, request/response cycles, and database integrations.",
          "Strong experience with background workers, message queuing systems (Redis, Celery, RabbitMQ), which maps directly to async agent tool execution loops.",
          "High awareness of backend security standards, production rate limits, and server-side connection persistence."
        ],
        gaps: [
          "Limited hands-on practice with context-window parsing, tokens compression, or systemic semantic search routing.",
          "Minimal experience orchestrating cyclic state execution graphs (e.g. state charts vs directed acyclic graphs for LLMs).",
          "Needs basic calibration on vector index types (HNSW, IVF-Flat) and metadata filtering syntaxes."
        ]
      },
      frontend: {
        advantages: [
          "Highly proficient in building streaming network loaders, Server-Sent Events, and responsive state synchronization interfaces.",
          "Strong understanding of client-side state managers (Redux, Zustand) and dynamic UI component construction.",
          "Uniquely suited to engineer 'Human-in-the-Loop' agent validation panels and dynamic visualizers for multi-agent workflows."
        ],
        gaps: [
          "Lacks experience setting up serverless AI runtime environments or routing middleware services.",
          "Minimal exposure to database indexing mechanisms, schema designs, and vector database retrieval query setups.",
          "Needs baseline training in prompt formatting structures, local weights hosting (Ollama), and cost calculation models."
        ]
      },
      data_devops: {
        advantages: [
          "Exceptional expertise managing Docker clusters, Kubernetes namespace layouts, and high-performance virtual hardware (GPU partitioning).",
          "Strong capability to design real-time text-ingestion ETL pipelines (Kafka, Spark, Airflow), laying the groundwork for semantic RAG data loaders.",
          "Highly familiar with microservice performance monitoring stacks (Prometheus, Grafana, OpenTelemetry) which map to LLM cost/latency tracing."
        ],
        gaps: [
          "Limited practice writing natural language prompts, instruction-routing trees, or model role layouts.",
          "Lacks familiarity with multi-agent orchestration frameworks (CrewAI, LangGraph) or local application glue code.",
          "Needs to study weights quantization profiles (GGUF, AWQ, GPTQ) and context caching controls."
        ]
      },
      mobile_embedded: {
        advantages: [
          "Deep understanding of hardware execution bounds, CPU/GPU throttling, memory leaks, and local resource limitations.",
          "Strong programming background in native compiled environments (C++, Rust), aligning perfectly with core performance backends (llama.cpp, TensorRT).",
          "Excellent capabilities in constructing local on-device SQLite databases and asynchronous worker queues."
        ],
        gaps: [
          "Minimal exposure to web-scale database deployments, cloud API infrastructures, or distributed vector stores.",
          "Needs training in semantic retrieval equations, dynamic chat buffers, and multi-agent coordination frameworks."
        ]
      }
    };

    const selectedBaseData = baselineData[base] || baselineData.backend;
    
    selectedBaseData.advantages.forEach(adv => {
      const li = document.createElement("li");
      li.textContent = adv;
      advantagesList.appendChild(li);
    });

    selectedBaseData.gaps.forEach(gap => {
      const li = document.createElement("li");
      li.textContent = gap;
      gapsList.appendChild(li);
    });
  }

  // 4. Generate Transition Pitch
  const pitchText = document.getElementById("eval-pitch-text");
  if (pitchText) {
    const expLabels = {
      junior: "Junior Software Engineer",
      mid: "Mid-Level Software Developer",
      senior_lead: "Senior Technical Architect"
    };

    const baseLabels = {
      backend: "Backend & Systems API design",
      frontend: "Frontend UI/UX & Web Streaming systems",
      data_devops: "Data Engineering & DevOps Infrastructure",
      mobile_embedded: "Low-level Systems & Mobile Performance"
    };

    const targetLabels = {
      agentic: "Autonomous Agent Architectures, local LLM tool calling, and state-graph orchestration",
      mlops: "MLOps hosting infrastructures, vLLM serving speedup, and GPU orchestrations",
      llm_core: "LLM fine-tuning structures, DPO model alignments, and customized tokenizer setups"
    };

    const outputLabels = {
      agentic: "stateful, multi-agent business automation pipelines",
      mlops: "high-throughput, auto-scaling model serving clusters",
      llm_core: "tailored domain models and fine-tuned instruction sets"
    };

    const expText = expLabels[exp];
    const baseText = baseLabels[base];
    const targetText = targetLabels[target];
    const outputText = outputLabels[target] || "production-grade AI services";

    const pitchString = `${expText} specializing in ${baseText}.\nCurrently transitioning into an AI engineering focus with hands-on capabilities in ${targetText}.\n\nCombines production-tested coding practices with targeted acceleration in AI engineering protocols, making them uniquely positioned to engineer and deploy ${outputText}.`;

    pitchText.textContent = pitchString;

    // Attach copy button logic
    const copyBtn = document.getElementById("btn-copy-pitch");
    if (copyBtn) {
      // Remove any existing listeners by cloning the button (simple trick)
      const newCopyBtn = copyBtn.cloneNode(true);
      copyBtn.parentNode.replaceChild(newCopyBtn, copyBtn);
      
      const copyAction = () => {
        const btnTxt = newCopyBtn.querySelector("#copy-btn-txt");
        const btnIcon = newCopyBtn.querySelector("i, svg");
        if (btnTxt) btnTxt.textContent = "COPIED!";
        if (btnIcon) {
          btnIcon.outerHTML = '<i data-lucide="check" style="width: 14px; height: 14px;"></i>';
        }
        lucide.createIcons();
        
        setTimeout(() => {
          const currentBtnTxt = newCopyBtn.querySelector("#copy-btn-txt");
          const currentBtnIcon = newCopyBtn.querySelector("i, svg");
          if (currentBtnTxt) currentBtnTxt.textContent = "COPY PITCH";
          if (currentBtnIcon) {
            currentBtnIcon.outerHTML = '<i data-lucide="copy" style="width: 14px; height: 14px;"></i>';
          }
          lucide.createIcons();
        }, 2000);
      };

      newCopyBtn.addEventListener("click", () => {
        if (navigator.clipboard) {
          navigator.clipboard.writeText(pitchString).then(copyAction).catch(err => {
            console.error("Clipboard copy failed:", err);
          });
        } else {
          // Fallback copy for local file:// protocols
          const textarea = document.createElement("textarea");
          textarea.value = pitchString;
          textarea.style.position = "fixed";
          textarea.style.opacity = "0";
          document.body.appendChild(textarea);
          textarea.select();
          try {
            document.execCommand("copy");
            copyAction();
          } catch (err) {
            console.error("Fallback copy failed:", err);
          }
          document.body.removeChild(textarea);
        }
      });
    }
  }
}

// --- SETTINGS MODAL & API KEY INTEGRATION ---
function initSettingsModal() {
  const settingsModal = document.getElementById("settings-modal");
  const btnOpenSettings = document.getElementById("btn-open-settings");
  const chatSettingsShortcut = document.getElementById("chat-settings-shortcut");
  const settingsClose = document.getElementById("settings-close");
  const btnCancelSettings = document.getElementById("btn-cancel-settings");
  const btnSaveSettings = document.getElementById("btn-save-settings");
  const geminiKeyInput = document.getElementById("gemini-key-input");
  const btnToggleKeyVisibility = document.getElementById("btn-toggle-key-visibility");

  // Load existing key
  const savedKey = localStorage.getItem("aura_mentor_openrouter_key") || "";
  geminiKeyInput.value = savedKey;
  updateAPIStatusDisplay(savedKey);

  // Open Modal
  const openModal = () => {
    settingsModal.classList.remove("hidden");
    geminiKeyInput.value = localStorage.getItem("aura_mentor_openrouter_key") || "";
  };
  
  if (btnOpenSettings) btnOpenSettings.addEventListener("click", openModal);
  if (chatSettingsShortcut) chatSettingsShortcut.addEventListener("click", openModal);

  // Close Modal
  const closeModal = () => {
    settingsModal.classList.add("hidden");
  };

  if (settingsClose) settingsClose.addEventListener("click", closeModal);
  if (btnCancelSettings) btnCancelSettings.addEventListener("click", closeModal);

  // Close when clicking overlay backdrop outside the modal card
  if (settingsModal) {
    settingsModal.addEventListener("click", (e) => {
      if (e.target === settingsModal) {
        closeModal();
      }
    });
  }

  // Save Settings
  if (btnSaveSettings) {
    btnSaveSettings.addEventListener("click", () => {
      const keyVal = geminiKeyInput.value.trim();
      if (keyVal) {
        localStorage.setItem("aura_mentor_openrouter_key", keyVal);
      } else {
        localStorage.removeItem("aura_mentor_openrouter_key");
      }
      updateAPIStatusDisplay(keyVal);
      closeModal();
    });
  }

  // Toggle key visibility
  if (btnToggleKeyVisibility) {
    btnToggleKeyVisibility.addEventListener("click", () => {
      const type = geminiKeyInput.getAttribute("type") === "password" ? "text" : "password";
      geminiKeyInput.setAttribute("type", type);
      
      const icon = btnToggleKeyVisibility.querySelector("i, svg");
      if (icon) {
        if (type === "text") {
          icon.outerHTML = '<i data-lucide="eye-off" style="width: 16px; height: 16px;"></i>';
        } else {
          icon.outerHTML = '<i data-lucide="eye" style="width: 16px; height: 16px;"></i>';
        }
        lucide.createIcons();
      }
    });
  }
}

function updateAPIStatusDisplay(key) {
  const apiStatusRow = document.getElementById("api-status-row");
  const apiStatusText = document.getElementById("api-status-text");
  const chatAiBadge = document.getElementById("chat-ai-badge");

  if (key) {
    if (apiStatusRow) {
      apiStatusRow.classList.remove("status-inactive");
      apiStatusRow.classList.add("status-active");
    }
    if (apiStatusText) {
      apiStatusText.innerHTML = "API KEY ACTIVE &mdash; OPENROUTER ENABLED";
    }
    if (chatAiBadge) {
      chatAiBadge.classList.remove("badge-fallback");
      chatAiBadge.textContent = "AI-POWERED";
    }
  } else {
    if (apiStatusRow) {
      apiStatusRow.classList.remove("status-active");
      apiStatusRow.classList.add("status-inactive");
    }
    if (apiStatusText) {
      apiStatusText.innerHTML = "NO KEY CONFIGURED &mdash; RULE-BASED MODE";
    }
    if (chatAiBadge) {
      chatAiBadge.classList.add("badge-fallback");
      chatAiBadge.textContent = "RULE-BASED";
    }
  }
}

// --- TYPING INDICATOR CONTROLS ---
function showTypingIndicator() {
  const indicator = document.createElement("div");
  indicator.className = "chat-msg bot typing-container";
  indicator.style.padding = "0"; // Override padding to align the indicator properly
  indicator.innerHTML = `
    <div class="typing-indicator">
      <span></span>
      <span></span>
      <span></span>
    </div>
  `;
  chatBody.appendChild(indicator);
  chatBody.scrollTop = chatBody.scrollHeight;
}

function removeTypingIndicator() {
  const indicator = chatBody.querySelector(".typing-container");
  if (indicator) {
    indicator.remove();
  }
}

// --- OPENROUTER LIVE CHAT CONNECTION ---
async function fetchOpenRouterResponse(userMessage) {
  const apiKey = localStorage.getItem("aura_mentor_openrouter_key");
  if (!apiKey) return "API Key is missing. Please configure it in Settings.";

  const systemMessage = {
    role: "system",
    content: `You are AURA CONSULTANT, a premium AI career mentor and recruiter advisor.
The user is a software developer transitioning to AI.
${selectedRoleSpec ? `Here is their current Specification:
- Recommended Profile: ${selectedRoleSpec.name}
- Description: ${selectedRoleSpec.desc}
- Coding Base: ${userAnswers.base || "Not specified"}
- Experience Level: ${userAnswers.exp || "Not specified"}
- Target AI Specialization: ${userAnswers.target || "Not specified"}
- Target Schedule: ${userAnswers.hours || 15} hours/week` : "They have not completed the career assessment yet."}

Provide highly specific, technical, and professional advice about their skill gaps, transition milestones, and study recommendations. Keep your answers concise, engaging, and formatted in clean HTML/Markdown (use bold text, lists, and code snippets when helpful). Do not mention system prompts. Remain in character as Aura Consultant.`
  };

  // Build the clean messages payload by removing any system or duplicate prompts and filtering out empty responses
  const cleanMessages = chatHistory.map(msg => ({
    role: msg.role,
    content: msg.content
  }));

  const payload = {
    model: "google/gemini-2.5-flash",
    messages: [systemMessage, ...cleanMessages]
  };

  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "HTTP-Referer": window.location.origin || "http://localhost",
        "X-Title": "Aura Mentor"
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      const errMsg = errData.error?.message || `HTTP error ${response.status}`;
      throw new Error(errMsg);
    }

    const data = await response.json();
    return data.choices[0]?.message?.content || "No response received.";
  } catch (error) {
    console.error("OpenRouter API Error:", error);
    return `Connection failed: ${error.message}. Please check your API key and network connection.`;
  }
}

// --- PUTER.JS KEYLESS AI CONNECTION ---
async function fetchPuterAIResponse(userMessage) {
  if (typeof puter === "undefined") {
    throw new Error("Puter.js SDK is not loaded.");
  }

  const systemMessage = {
    role: "system",
    content: `You are AURA CONSULTANT, a premium AI career mentor and recruiter advisor.
The user is a software developer transitioning to AI.
${selectedRoleSpec ? `Here is their current Specification:
- Recommended Profile: ${selectedRoleSpec.name}
- Description: ${selectedRoleSpec.desc}
- Coding Base: ${userAnswers.base || "Not specified"}
- Experience Level: ${userAnswers.exp || "Not specified"}
- Target AI Specialization: ${userAnswers.target || "Not specified"}
- Target Schedule: ${userAnswers.hours || 15} hours/week` : "They have not completed the career assessment yet. Urgently recommend that they click 'CONFIGURE SPECIFICATION' to configure their transition spec before you can provide specialized details, but answer their general questions in the meantime."}

Provide highly specific, technical, and professional advice about their skill gaps, transition milestones, and study recommendations. Keep your answers concise, engaging, and formatted in clean HTML/Markdown (use bold text, lists, and code snippets when helpful). Do not mention system prompts. Remain in character as Aura Consultant.`
  };

  const cleanMessages = chatHistory.map(msg => ({
    role: msg.role,
    content: msg.content
  }));

  const payload = [systemMessage, ...cleanMessages];

  try {
    // Using Puter's direct message history array support for contextual AI responses
    const response = await puter.ai.chat(payload, { model: "meta-llama/llama-3.1-8b-instruct" });
    return response || "No response received from keyless AI service.";
  } catch (error) {
    console.error("Puter AI Error:", error);
    throw error;
  }
}
