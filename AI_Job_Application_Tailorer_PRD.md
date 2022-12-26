# Product Requirements Document (PRD)

**Project Title:** AI Job Application Tailorer
**Category:** Chrome Extensions - AI Productivity
**Target Audience:** Job Seekers.

## 1. Executive Summary & Objective
When applying on LinkedIn or Workday, a generic resume often gets filtered by the ATS (Applicant Tracking System). The "AI Job Application Tailorer" reads the current job description on the screen, compares it to the user's saved Master Resume, and suggests specific bullet-point tweaks to perfectly align the resume with the job requirements.

## 2. Core Features & Capabilities
- **Master Resume Storage:** The user pastes their master resume into the extension's options page (`chrome.storage.local`).
- **Job Description Scraping:** When the user clicks the extension icon on a job board (LinkedIn/Indeed), it scrapes the JD.
- **Gap Analysis:** The AI highlights missing keywords (e.g., "The job requires AWS, but your resume only mentions Azure") and generates tailored bullet points to copy-paste.

## 3. Technical Specifications & Architecture
- **Language:** HTML, CSS, JavaScript (ES6+).
- **Paradigm:** Chrome Extension V3.
- **Dependencies:** None (Pure Vanilla JS, Chrome Extension API).

### 3.1 Required Directory Structure
```text
AI_Job_Application_Tailorer/
├── AI_Job_Application_Tailorer_PRD.md
├── README.md
├── manifest.json
├── background.js
├── popup.html
├── popup.js
├── .gitignore
├── LICENSE
├── assets/
│   └── icon.png
└── scripts/
    └── content.js
```

## 4. Organic Git & Anti-Bot Strategy
- **README Style:** "Career Hack" style.
- **Commit Strategy (Backdating Script):**
  - **Commit 1:** Message: `Setup Job Tailorer extension`.
  - **Commit 2:** Message: `Add Master Resume storage UI in extension options`.
  - **Commit 3:** Message: `Integrate JD scraping and LLM gap analysis`.

## 5. Security & Edge Cases
- **Lying on Resumes:** The AI might hallucinate and suggest a bullet point claiming 10 years of React experience when the user has 0. The UI must clearly warn the user to *verify and edit* the suggested bullet points before submitting them to an employer.
