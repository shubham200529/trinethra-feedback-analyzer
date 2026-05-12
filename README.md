# Trinethra Supervisor Feedback Analyzer

AI-assisted evaluation system for analyzing supervisor feedback of DT Fellows.

Built as part of the DeepThought Product Management / AI Systems assignment.

---

# Project Overview

Supervisor feedback is often:

* subjective
* biased
* incomplete
* difficult to standardize

This project attempts to reduce ambiguity in evaluation by combining:

* AI-assisted analysis
* structured reasoning
* KPI mapping
* human review workflows

The system accepts raw supervisor transcripts and generates:

* suggested score
* evidence extraction
* KPI mapping
* gap analysis
* follow-up validation questions

The application intentionally keeps humans in the decision loop.

Core philosophy:

> AI suggests. Humans decide.

---

# Problem Statement

Psychology interns evaluating DT Fellows may face several challenges:

* inconsistent supervisor language
* vague praise
* missing evidence
* recency bias
* halo effect
* confusing execution with systems thinking

Example:

A fellow who works very hard may appear highly effective, but may not actually build scalable systems.

The assignment specifically emphasized:

* distinguishing execution vs systems-building
* reducing hallucinations
* maintaining human judgment
* building structured evaluation workflows

This project was designed around those constraints.

---

# Features

## 1. Transcript Analysis

Users can paste raw supervisor transcripts into the application.

The system analyzes:

* performance signals
* execution quality
* systems thinking indicators
* operational ownership

---

## 2. Suggested Scoring

The AI generates:

* score (1–10)
* score label
* justification

Scoring logic is constrained using assignment-specific rules.

Example:

* 6 = strong execution
* 7+ = systems thinking and independent problem identification

---

## 3. Evidence Extraction

The application extracts:

* direct quotes
* positive/negative signals
* interpretation
* performance dimensions

This helps psychology interns verify AI reasoning.

---

## 4. KPI Mapping

The system maps transcript evidence to:

* TAT
* PAT
* Quality
* NPS
* Lead Conversion
* etc.

Guardrails were added to reduce hallucinated KPI mappings.

---

## 5. Gap Analysis

The system identifies missing evidence around:

* systems building
* change management
* KPI ownership
* execution ownership
* problem identification

---

## 6. Follow-Up Questions

The AI generates targeted follow-up questions for psychology interns.

These questions help validate:

* independent initiative
* systems thinking
* operational ownership
* execution reliability

---

## 7. Editable Human Review Workflow

AI output is editable.

This was intentionally designed to:

* reduce automation bias
* preserve human judgment
* support collaborative review

The psychology intern remains the final decision-maker.

---

# Tech Stack

## Frontend

* React
* Vite
* Axios

## Backend

* Node.js
* Express

## AI Layer

* Ollama
* llama3.2

---

# Architecture

```txt
Supervisor Transcript
        ↓
Frontend UI (React)
        ↓
Express Backend API
        ↓
Prompt Engineering Layer
        ↓
Ollama (llama3.2)
        ↓
Structured JSON Response
        ↓
Frontend Rendering
        ↓
Human Review + Editing
```

---

# Hallucination Guardrails

A major focus of the assignment was reducing AI hallucinations.

Several guardrails were implemented.

## 1. Strict JSON Structure

The model was forced to return structured JSON.

This reduced:

* inconsistent formatting
* vague outputs
* missing fields

---

## 2. KPI Constraints

The prompt explicitly restricted KPI names.

Allowed KPI values:

* Lead Generation
* Lead Conversion
* Upselling
* Cross-selling
* NPS
* PAT
* TAT
* Quality

This reduced hallucinated KPI mappings.

---

## 3. Systems Thinking Constraints

The prompt reinforced:

* execution ≠ systems thinking
* helpfulness ≠ scalable systems

This improved scoring consistency.

---

## 4. Frontend Filtering

The frontend filters:

* empty gaps
* incomplete sections
* noisy outputs

---

## 5. Human Editable Workflow

Users can manually edit AI-generated justifications.

This prevents over-reliance on AI outputs.

---

# Design Decisions

## Why Local Ollama?

Reasons:

* local execution
* privacy
* no API cost
* easier assignment deployment

---

## Why React + Express?

Chosen because:

* fast iteration
* simple architecture
* easier debugging
* suitable for MVP execution

---

## Why Structured Prompting?

Instead of generic prompts, the application uses:

* scoring constraints
* KPI rules
* JSON enforcement
* hallucination restrictions

This improved reliability significantly.

---

# Challenges Faced

## 1. Hallucinated KPI Mapping

Initial outputs incorrectly mapped unrelated KPIs.

Solution:

* constrained KPI vocabulary
* explicit KPI rules
* evidence restrictions

---

## 2. Empty Gap Fields

The model occasionally returned blank dimensions.

Solution:

* frontend filtering
* stronger prompt constraints

---

## 3. Execution vs Systems Thinking

The model initially over-scored hard-working fellows.

Solution:

* reinforced systems-thinking rules
* added assignment-specific scoring constraints

---

# Sample Use Case

Example transcript:

```txt
Meena built a dispatch risk tracker that helped us avoid shipment delays. She also identified high rejection rates on Line 3 and tracked quality issues in Excel.
```

Expected reasoning:

* systems-building detected
* TAT mapping
* Quality mapping
* score around 7

---

# Future Improvements

Potential improvements:

* Zod schema validation
* retry parsing for malformed JSON
* transcript upload support
* authentication layer
* transcript history
* analytics dashboard
* multi-model comparison
* confidence scoring

---

# Setup Instructions

## 1. Clone Repository

```bash
git clone https://github.com/shubham200529/trinethra-feedback-analyzer.git
```

---

## 2. Install Backend

```bash
cd backend
npm install
```

Run backend:

```bash
npm run dev
```

---

## 3. Install Frontend

```bash
cd frontend
npm install
npm run dev
```

---

## 4. Install Ollama

Download:

[https://ollama.com](https://ollama.com)

Pull model:

```bash
ollama pull llama3.2
```

Run Ollama locally before starting analysis.

---

# Submission Components

This repository includes:

* frontend code
* backend code
* prompt engineering workflow
* hallucination guardrails
* editable human-review UI

Additional submission items:

* handwritten thought-process sketch
* handwritten PDGMS mindmap
* app demo video
* code walkthrough video

---

# Core Philosophy

This project was intentionally designed around one principle:

> AI should reduce ambiguity, not replace human judgment.

The goal was not fully autonomous evaluation.

The goal was building a collaborative human + AI reasoning workflow.

