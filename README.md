# LEGALMIND AI — AI Legal Document Intelligence & Access Platform

> **Google PromptWars / Hack2Skill AI Challenge Entry**  
> *Tagline:* **Your Legal Documents. Decoded. Your Next Steps. Made Clear.**

---

## 🌟 Executive Summary

**LegalMind AI** is an evidence-grounded legal document intelligence and access platform designed for ordinary individuals—students, employees, tenants, freelancers, and small business owners—who need to understand complex contracts without needing a law degree.

Rather than acting as a generic chatbot or basic text summarizer, LegalMind AI translates legalese into structured, verifiable, page-cited insights, highlights hidden financial liabilities and restrictive covenants, enables what-if scenario exploration, performs multi-document offer diffing, and generates structured lawyer consultation briefs.

---

## 🚀 Key Differentiators & 5 Intelligence Layers

1. **Layer 1 — Document Understanding:** Automated extraction of document type, key parties, effective dates, financial commitments, notice periods, and missing provisions.
2. **Layer 2 — 3-Level Clause Explainer:** Every clause is explained across 3 distinct levels:
   - **Level A:** Exact Source Text (unaltered excerpt with page metadata)
   - **Level B:** Plain English Translation (accessible for non-lawyers)
   - **Level C:** Practical & Financial Implications (obligations, exceptions, questions to clarify)
3. **Layer 3 — Risk & Obligation Engine:** Scans contracts for financial liabilities (clawbacks, un-prorated bonuses), restrictive covenants (non-competes, non-solicits), off-hours IP claims, and drafting ambiguities with severity impact ratings.
4. **Layer 4 — What-If Scenario Explorer:** Evaluates hypothetical user situations (e.g., *"What if I resign after 6 months?"*) directly against contractual text to produce conditional explanations, practical outcomes, missing facts, and next steps.
5. **Layer 5 — Multi-Document Comparison Matrix:** Side-by-side agreement diffing (e.g., original offer vs. revised offer) with visual change badges (*Added*, *Removed*, *Modified*, *Unchanged*).
6. **Bonus Layer — Legal Preparation Copilot & Evidence RAG Chat:** Generates downloadable lawyer consultation briefs and answers user queries backed by clickable `[Document Name, Page X, Clause Y]` citations.

---

## 🛠️ Technology Stack

- **Frontend:** Next.js (App Router), React, TypeScript, Tailwind CSS, Lucide Icons, Recharts, Framer Motion.
- **Backend:** Python FastAPI, Pydantic V2, SQLAlchemy, PyMuPDF (`fitz`), `python-docx`, Pytest.
- **AI & RAG Engine:** Google Gemini API (`gemini-2.5-flash`), Google GenAI SDK, Vector Cosine Retrieval, Deterministic Judge Demo Fallback.
- **Database:** SQLite (local development) / PostgreSQL with `pgvector` support.
- **Containerization:** Docker & Docker Compose.

---

## 🏛️ System Architecture

```
                                +-----------------------------+
                                |  Next.js App Router (React) |
                                |  Tailwind CSS & Recharts UI |
                                +--------------+--------------+
                                               |
                                        REST API / JSON
                                               |
                                +--------------v--------------+
                                |    FastAPI Python Server    |
                                +--------------+--------------+
                                               |
         +-------------------------------------+-------------------------------------+
         |                                     |                                     |
+--------v--------+                   +--------v--------+                   +--------v--------+
| PyMuPDF / docx  |                   | Gemini API /    |                   | SQLite DB &     |
| Clause Chunking |                   | Prompt Pipeline |                   | Vector Index    |
+-----------------+                   +-----------------+                   +-----------------+
```

---

## ⚡ Quick Start & Local Setup

### 1. Backend Setup

```bash
cd backend
python -m venv venv
# On Windows: venv\Scripts\activate
pip install -r requirements.txt
python -m pytest app/tests
uvicorn app.main:app --reload --port 8000
```
*Backend API docs available at:* `http://localhost:8000/docs`

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```
*Frontend running at:* `http://localhost:3000`

### 3. Docker Compose Setup

```bash
docker-compose up --build
```

---

## ⚖️ Responsible AI & Disclaimer

LegalMind AI is an informational tool built to improve legal document literacy and access. It does **not** provide legal advice, establish an attorney-client relationship, or replace consultation with a qualified legal professional. All AI insights are grounded in source text and explicitly communicate uncertainty where information is missing.
