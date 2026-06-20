# Aura Mentor

> **Create. Inspire. Evolve.**

Aura Mentor is a premium, highly aesthetic AI career transition planner and curriculum scheduler designed for software developers evolving into **AI Engineering**, **MLOps**, and **LLM architectures**. Configure your transition spec, generate structured learning timelines, and discover live job pipelines — all in one sleek, intelligent dashboard.

---

## ✨ Features

### 🎯 Career Spec Builder
A 4-step interactive wizard that calibrates your background baseline (Backend, Frontend, DevOps/Data, or Mobile/Systems) against your target AI specialization — producing a custom-tailored career transition profile.

### 📅 Dynamic Timeline Scheduler
Breaks your learning curriculum into structured phases with accurate week-by-week planning. The timeline scales automatically as you adjust your weekly hour commitment using the interactive slider.

### 🤖 AI Chatbot Consultant (Tri-Tier)
A fully contextual career advisor chat built with real AI:
- **Tier 1 (Keyless)**: Uses [Puter.js](https://puter.com) to connect to `meta-llama/llama-3.1-8b-instruct` — **no setup required**, works out of the box.
- **Tier 2 (Private Key)**: Paste your [OpenRouter](https://openrouter.ai) API key in settings to unlock premium models like `google/gemini-2.5-flash`.
- **Tier 3 (Offline Fallback)**: Built-in rule-based responses if both AI services are unavailable.

### 📊 Evaluation Dashboard
Circular gauge metrics evaluating your Software Design, ML Mathematics, AI Architecture, and Ops readiness — dynamically computed based on your wizard answers.

### 🔗 Live Job Pipeline
Pre-computed Boolean job search queries auto-launched on **LinkedIn** and **Naukri** targeting your specific AI specialization and tech stack.

### ⚙️ Settings & API Key Management
Gear icon in the header opens a secure settings modal. API keys are stored only in your browser's `localStorage` and are never sent to any external server other than the official OpenRouter API endpoint.

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Structure | Semantic HTML5 |
| Styling | Vanilla CSS (Nexa Design System) |
| Logic | Async ES6+ JavaScript |
| Icons | Lucide Icons (CDN) |
| Fonts | Space Grotesk & Outfit (Google Fonts) |
| Keyless AI | [Puter.js](https://js.puter.com/v2/) |
| Private AI | [OpenRouter API](https://openrouter.ai) |

---

## 🚀 Getting Started

> **⚠️ Important**: Puter.js requires a web server context. Opening `index.html` directly via `file:///` **will not work**. You must serve the files through a local server.

### Option A — Node.js (Recommended)
```bash
npx http-server -p 8080
```

### Option B — Python 3
```bash
python -m http.server 8080
```

Then open your browser at:
```
http://localhost:8080
```

---

## 🔑 Configuring a Private AI Key (Optional)

For enhanced AI performance using premium models:

1. Click the ⚙️ **gear icon** in the top-right of the header.
2. Enter your **OpenRouter API key** (format: `sk-or-v1-...`).
   - Get a free key at [openrouter.ai](https://openrouter.ai).
3. Click **Save Config**.
4. The chat badge updates to `AI-POWERED` — you're now using `google/gemini-2.5-flash`.

---

## 🗂️ Project Structure

```
ai-career-mentor/
├── index.html       # Main HTML structure, layout & Lucide icons
├── styles.css       # Nexa Design System — all styles and animations
└── app.js           # Application logic, AI integrations, wizard & dashboard
```

---

## 📸 Screenshots

| Hero Section | Career Spec Wizard | AI Dashboard |
|---|---|---|
| Dynamic orbit hero with floating spec cards | 4-step multi-select questionnaire | Timeline, gap analysis, evaluation gauges |

---
<img src="images/start.png" alt="Screenshot" width="500">
<img src="images/next1.png" alt="Screenshot" width="500">
<img src="images/next2.png" alt="Screenshot" width="500">
<img src="images/next3.png" alt="Screenshot" width="500">
<img src="images/next4.png" alt="Screenshot" width="500">
<img src="images/next5.png" alt="Screenshot" width="500">
<img src="images/next6.png" alt="Screenshot" width="500">
<img src="images/next7.png" alt="Screenshot" width="500">
<img src="images/next8.png" alt="Screenshot" width="500">
<img src="images/next9.png" alt="Screenshot" width="500">
<br>
## 📄 License

MIT License — free to use, modify, and distribute.

---

<div align="center">
  <strong>AURA</strong><span style="color:#00a3ff">MENTOR</span> &nbsp;·&nbsp; CREATE. INSPIRE. EVOLVE.
</div>
