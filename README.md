# LAWGLIDER
## AI-Powered Multilingual Legal & Government Assistant
### *"Bridge Justice for Every Citizen"*

---

## 📌 Overview

LawGlider is an AI-powered multilingual legal accessibility platform using Google Gemini designed to bridge India's legal and governance communication gap. Millions of citizens struggle with legal documents, government schemes, and public services due to language barriers, legal jargon, lack of digital literacy, and unaffordable legal counsel.

LawGlider solves this problem by combining:

- AI-powered legal document simplification
- Multilingual regional language support
- Government scheme discovery
- 24/7 legal chatbot assistance

All within a simple, mobile-responsive platform.

---

# 🚨 Problem Statement

India's legal and governance ecosystem remains inaccessible to a large portion of the population.

### Key Challenges

- Legal documents are written in complex English and legal terminology.
- Citizens remain unaware of government welfare schemes.
- Government portals are difficult to navigate and mostly English-based.
- Legal consultation is expensive and inaccessible for rural populations.
- Senior citizens and first-time users struggle with digital systems.

These issues disproportionately affect:

- Rural citizens
- Women
- Senior citizens
- Daily wage workers
- Marginalized communities

---

# 💡 Proposed Solution

LawGlider addresses these challenges through four major pillars:

## 1. Legal Document Simplification
Upload legal PDFs such as:

- FIRs
- Contracts
- Court notices

The AI instantly generates:

- Plain-language explanations
- Key clauses
- Rights & obligations
- Risks & next steps

---

## 2. Multilingual AI Legal Assistant

SimplyLaw AI responds in regional Indian languages including:

- Kannada
- Hindi
- Tamil
- Bengali
- English

This makes governance communication more accessible.

---



## 4. Government Scheme Finder

An intelligent recommendation system that helps citizens discover:

- Welfare schemes
- Subsidies
- Benefits
- Eligibility-based programs

Based on:

- State
- Category
- User profile

---

# 🎯 Objectives

- Provide free AI-powered legal guidance
- Simplify legal documents into understandable language
- Increase legal literacy among citizens
- Help users discover government schemes
- Eliminate language barriers in governance
- Guide users through government procedures step-by-step

---

# 👥 Target Users

| User Segment | Primary Need | Key Benefit |
|---|---|---|
| Rural Citizens | Government scheme awareness | Regional language support |
| Students | Legal rights education | Free AI guidance |
| Senior Citizens | Simplified legal procedures | Voice assistance |
| Small Business Owners | Contract understanding | Document simplification |
| First-time Legal Users | FIR & notice guidance | Plain-language explanations |
| Regional Language Speakers | Non-English legal content | Multilingual responses |

---

# 📈 Market Demand

- India has over 900M citizens needing accessible governance.
- Regional language internet users now outnumber English users.
- Legal-tech in India is growing rapidly.
- Digital India initiatives support AI-based governance systems.
- Rural areas still lack affordable legal support.

---

# 🏆 Competitor Analysis

| Platform | Features | Limitations | LawGlider Advantage |
|---|---|---|---|
| VakilSearch | Legal services | Expensive & English-only | Free & multilingual |
| India.gov.in | Government portal | Complex navigation | AI-guided simplicity |
| ChatGPT | General AI | Not India-law focused | India-specific guidance |
| MyScheme.gov.in | Scheme database | No AI assistance | AI-powered matching |
| LawGlider | AI + Legal + Schemes | Unified system | All-in-one solution |

---

# ⚙️ Tech Stack

## Run locally

Install Node.js 20.19+ or 22.12+ and get a Gemini API key from [Google AI Studio](https://aistudio.google.com/apikey). The application runs locally, while Gemini requests require an internet connection.

1. Copy `server/.env.example` to `server/.env` and set `GEMINI_API_KEY` (or update the existing file).
2. In a terminal, run `cd server`, `npm install`, and `npm run dev`.
3. In a second terminal, run `cd client`, `npm install`, and `npm run dev`.
4. Open the localhost URL printed by Vite (usually http://localhost:5173). The API runs at http://localhost:8787.

Previously uploaded documents with Ollama embeddings must be uploaded again. Gemini API usage is subject to your account's quotas and pricing. Uploaded text is sent to Google's API.

## Frontend
- React.js
- HTML
- CSS

## Backend
- Node.js
- Express.js

## AI & NLP
- Gemini API

## Translation
- Google Translate API

## Voice Support
- Web Speech API
- Speech Recognition API

## Document Processing
- PDF.js
- pdf-parse

## Database / Storage
- Local storage
- Government datasets

---

# 🧠 System Architecture

```text
User Input (Text)
        ↓
Language Detection
        ↓
AI Intent Processing
        ↓
Legal/Government Database Query
        ↓
Response Simplification
        ↓
Regional Language Translation
        ↓
User Display
```

---

# ✨ Features

## Core Features

### 🤖 AI Legal Chatbot
24/7 multilingual assistant for:
- Legal queries
- Civic information
- Rights awareness

### 📄 Document Simplifier
Upload legal PDFs and receive:
- Simplified explanations
- Key clauses
- Rights & obligations
- Risks analysis

### 🏛️ Government Scheme Finder
Find schemes based on:
- State
- Category
- User eligibility

### 🌐 Multilingual Translation
Real-time translation into Indian regional languages.



### ⚡ Real-time Query Assistance
Instant AI-powered responses.

---

# 🎨 UI/UX Highlights

- Off-white accessible design
- Mobile-responsive interface
- Minimal cognitive load
- Floating AI assistant
- Quick-access category filters

---

# 🔄 Workflow

1. User enters query or uploads document
2. Language detection begins
3. AI processes intent
4. Backend fetches legal/scheme data
5. Response is simplified
6. Translation is applied
7. Final output displayed to user

---

# 🚀 Innovation & Uniqueness

- Unified legal + scheme discovery platform
- Regional language AI support
- Legal document comprehension system
- Voice accessibility
- Citizen-first UX design
- Free-to-use public utility
- Actionable legal guidance

---

# 🔮 Future Scope

- DigiLocker integration
- Aadhaar verification
- WhatsApp & SMS integration
- Court case tracking
- AI legal document generation
- Lawyer consultation booking
- Android/iOS mobile app
- Fine-tuned Indian legal AI models

---

# ⚠️ Challenges Faced

- Legal dataset collection
- Translation accuracy
- API rate limits
- AI response validation
- Hackathon time constraints

---

# 🌍 Social Impact

LawGlider promotes:

- Legal literacy
- Digital inclusion
- Accessible governance
- Welfare awareness
- Equal access to justice

---

# 🎯 SDG Alignment

| SDG Goal | Contribution |
|---|---|
| SDG 4 — Quality Education | Legal literacy & civic awareness |
| SDG 10 — Reduced Inequalities | Bridges legal accessibility gaps |
| SDG 16 — Peace, Justice & Strong Institutions | Improves access to justice |

---

# 📊 Feasibility Analysis

- Scalable cloud architecture
- Low operational costs
- Mobile-first accessibility
- Suitable for rural connectivity conditions
- Sustainable via CSR & partnerships

---

# 🏁 Conclusion

LawGlider aims to democratize legal and governance access across India through AI-powered multilingual assistance.

By combining:

- Legal document simplification
- Regional language support
- Government scheme discovery
- AI legal assistance

LawGlider helps bridge the gap between citizens and essential legal/government services.

---

# 👨‍💻 Team Members

- Aniruddha Sarkar
- Himadri Ghosh
- Aditya Kumar Thakur
- S Chranjeevi

---

# 📚 References

- India.gov.in
- MyScheme.gov.in
- OpenAI API Documentation
- Google Gemini API Documentation
- Google Translate API
- Web Speech API Documentation
- React.js Documentation
- Node.js Documentation

---

# 📄 Documentation Source

This README was created based on the official LawGlider Hackathon Documentation. fileciteturn0file0

