<div align="center">

# 💼 LinkedIn Post Bot

### AI-Powered Cold Email Generator

[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

**Turn LinkedIn hiring posts into personalized cold emails — powered by AI.**

Paste a LinkedIn post, upload your resume, and let AI craft the perfect outreach email. Review, edit, and send it — all from one sleek interface.

---

</div>

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🤖 **AI Email Generation** | Uses Google Gemini to analyze LinkedIn posts and your resume to craft tailored emails |
| 📄 **Resume Parsing** | Upload your PDF resume — the AI extracts relevant skills and experience |
| 📧 **Smart Email Detection** | Automatically finds email addresses mentioned in LinkedIn posts |
| ✏️ **Edit Before Sending** | Review and customize the AI-generated subject, body, and recipient |
| 📎 **Auto Resume Attachment** | Your resume is automatically attached when the email is sent via SMTP |
| 🎯 **3-Step Workflow** | Guided Input → Preview → Sent flow with a visual step indicator |
| 🌙 **Dark LinkedIn Theme** | Premium dark UI inspired by LinkedIn's brand colors |
| 📱 **Fully Responsive** | Works beautifully on desktop, tablet, and mobile |

---

## 📸 Preview

### Step 1 — Paste Post & Upload Resume

Paste the full text of a LinkedIn hiring post and upload your resume as a PDF. The AI uses both to generate a hyper-personalized email.

<div align="center">
  <img src="public/preview/01-input-form.png" alt="Input Form — Paste LinkedIn post and upload resume" width="700" />
</div>

---

### Step 2 — Review & Edit the AI-Generated Email

The AI drafts a professional email with the correct recipient, subject line, and body. You can edit everything before sending.

<!-- Email Preview screenshot placeholder — see the live app for the full experience -->

---

### Step 3 — Email Sent Successfully

Once sent, the app confirms delivery and lets you generate another email instantly.

<div align="center">
  <img src="public/preview/03-success-screen.png" alt="Success Screen — Email sent confirmation" width="700" />
</div>

---

### 📬 What the Recipient Sees

The email lands in the recruiter's inbox with your resume attached — professional and ready to go.

<div align="center">
  <img src="public/preview/04-email-received.png" alt="Gmail Inbox — Received personalized email with resume attached" width="700" />
</div>

---

## 🏗️ Architecture

```
┌──────────────────────────────────────────────────────────┐
│                     Next.js Frontend                     │
│                                                          │
│  ┌─────────┐    ┌──────────────┐    ┌────────────────┐   │
│  │  Input   │───▶│ Email Preview │───▶│ Success Screen │   │
│  │  Form    │    │  (Editable)  │    │                │   │
│  └─────────┘    └──────────────┘    └────────────────┘   │
│       │                │                                 │
│       ▼                ▼                                 │
│  ┌──────────────────────────────┐                        │
│  │        API Client (lib/api)  │                        │
│  └──────────────┬───────────────┘                        │
└─────────────────┼────────────────────────────────────────┘
                  │  REST API
                  ▼
┌──────────────────────────────────────────────────────────┐
│              FastAPI Backend (Python)                     │
│                                                          │
│  ┌──────────┐  ┌──────────────┐  ┌───────────────────┐   │
│  │  Gemini  │  │ PDF Parser   │  │   SMTP Mailer     │   │
│  │   AI     │  │ (Resume)     │  │   (Send Email)    │   │
│  └──────────┘  └──────────────┘  └───────────────────┘   │
└──────────────────────────────────────────────────────────┘
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18
- **npm** or **yarn**
- A running instance of the [LinkedIn Post Bot Backend](https://github.com/your-username/linkdin_post_bot_backend) (FastAPI)

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/linkdin_post_bot_frontend.git
cd linkdin_post_bot_frontend

# Install dependencies
npm install
```

### Configuration

Create a `.env.local` file in the project root:

```env
# Backend API URL (defaults to http://localhost:8000 if not set)
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📂 Project Structure

```
linkdin_post_bot_frontend/
├── app/
│   ├── globals.css        # Design system — tokens, components, animations
│   ├── layout.tsx         # Root layout with Inter font & SEO metadata
│   └── page.tsx           # Main page — orchestrates the 3-step flow
├── components/
│   ├── Header.tsx         # App branding & subtitle
│   ├── StepIndicator.tsx  # Visual step progress bar (1 → 2 → 3)
│   ├── InputForm.tsx      # LinkedIn post textarea + PDF drag-and-drop
│   ├── EmailPreview.tsx   # Editable email preview with recipient chips
│   ├── SuccessScreen.tsx  # Confirmation screen after sending
│   └── Toast.tsx          # Notification toasts (success / error)
├── lib/
│   └── api.ts             # API client — generate & send email endpoints
├── public/
│   └── preview/           # README preview screenshots
├── package.json
└── tsconfig.json
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | Next.js 16 (App Router) |
| **UI Library** | React 19 |
| **Language** | TypeScript 5 |
| **Styling** | Vanilla CSS with custom design tokens |
| **Font** | Inter (via `next/font`) |
| **API** | Fetch-based REST client |
| **Backend** | FastAPI + Google Gemini + SMTP |

---

## 🎨 Design Highlights

- **Dark theme** with LinkedIn's signature `#0A66C2` blue
- **Glassmorphism** cards with `backdrop-filter: blur(12px)`
- **Gradient accents** on buttons, headers, and active elements
- **Smooth animations** — `fadeSlideUp`, `scaleIn`, `slideInRight`
- **Micro-interactions** — hover lifts, focus glows, loading spinners with animated dots
- **Responsive breakpoints** — labels collapse on mobile, button groups stack vertically

---

## 📜 API Endpoints Used

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/generate` | Accepts `post_text` + `resume` (PDF), returns AI-generated email |
| `POST` | `/api/send` | Sends the email via SMTP with the resume attached |
| `GET` | `/` | Health check — verifies backend is running |

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

<div align="center">

**Built with ❤️ using Next.js, React, and AI**

⭐ Star this repo if you found it useful!

</div>
