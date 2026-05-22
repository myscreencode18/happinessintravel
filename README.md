# Happiness Plan — Corporate Events, Group Travel & Fleet Logistics

> **"Movement, Managed."** — Premium MERN stack website for Happiness Plan.

## 🏗 Project Structure

```
happiness-plan/
├── frontend/          # React + Vite + Tailwind CSS v4 + Framer Motion
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Hero.jsx              # Animated map canvas hero
│   │   │   ├── TrustStrip.jsx        # Client logos
│   │   │   ├── Offerings.jsx         # 3-panel expandable sections
│   │   │   ├── MadhyaPradesh.jsx     # Curated circuit selector
│   │   │   ├── ExecutedExperiences.jsx # Proof/case studies
│   │   │   ├── Fleet.jsx             # Vehicle browser
│   │   │   ├── Associates.jsx        # Network visualization
│   │   │   ├── SmartInquiry.jsx      # 3-step guided form
│   │   │   ├── FinalCTA.jsx          # Closing CTA
│   │   │   ├── Footer.jsx
│   │   │   └── WhatsAppButton.jsx
│   │   ├── pages/
│   │   │   └── Home.jsx
│   │   ├── hooks/
│   │   │   └── useInView.js
│   │   └── index.css                 # Design tokens + global styles
│   └── package.json
│
└── backend/           # Express + MongoDB + Mongoose
    ├── models/
    │   └── Inquiry.js
    ├── controllers/
    │   └── inquiryController.js
    ├── routes/
    │   └── inquiry.js
    ├── server.js
    └── .env.example
```

## 🚀 Setup & Run

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)

### 1. Backend Setup

```bash
cd backend
cp .env.example .env
# Edit .env with your MongoDB URI and SMTP settings
npm install
npm run dev
```

Backend runs at: `http://localhost:5000`

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at: `http://localhost:3000`

## 🎨 Design System

| Token | Value |
|-------|-------|
| Primary Navy | `#01174D` |
| Gold Accent | `#FFCB18` |
| Forest Green | `#2F5D50` |
| Dark BG | `#080E1F` |
| Warm Gray | `#AEB6C2` |

**Fonts:**
- Headlines: Playfair Display (serif)
- Body: DM Sans (clean sans)

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/inquiry` | Submit new inquiry |
| `GET` | `/api/inquiry` | List all inquiries (admin) |
| `PATCH` | `/api/inquiry/:id/status` | Update inquiry status |
| `GET` | `/api/health` | Health check |

### Inquiry Payload
```json
{
  "type": "corporate | travel | fleet",
  "location": "Dubai",
  "groupSize": "120",
  "date": "August 2025",
  "name": "Rahul Sharma",
  "email": "rahul@company.com",
  "phone": "+91 98765 43210",
  "message": "Looking for end-to-end corporate event."
}
```

## 🔧 Environment Variables

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/happiness-plan
FRONTEND_URL=http://localhost:3000

# Email notifications (optional but recommended)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your@gmail.com
SMTP_PASS=your-app-password
NOTIFY_EMAIL=hello@happinessplan.in
```

## 🌐 Production Deployment

### Frontend (Vercel/Netlify)
```bash
cd frontend
npm run build
# Deploy the dist/ folder
```

### Backend (Railway/Render/VPS)
```bash
cd backend
npm start
```

Update `FRONTEND_URL` in backend `.env` to your production domain.
Update the Vite proxy in `frontend/vite.config.js` to point to your production API.

## ✨ Features

- **Animated Hero** — SVG map with animated travel routes and pulsing dots
- **Trust Strip** — Client logo showcase immediately after hero
- **3-Panel Offerings** — Expandable horizontal panels (Corporate / Travel / Fleet)
- **MP Circuits** — Interactive destination selector with animated transitions
- **Case Studies** — Proof section with testimonials and project details
- **Fleet Browser** — Tabbed vehicle showcase with specs
- **Network Viz** — SVG node graph for industry associations
- **Smart Inquiry** — 3-step guided form (Type → Details → Contact)
- **Email Notifications** — Automatic email to team on new inquiry
- **WhatsApp CTA** — Non-intrusive, context-aware WhatsApp link
- **Fully Responsive** — Mobile-first design

## 📦 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, Tailwind CSS v4 |
| Animation | Framer Motion |
| Icons | Lucide React |
| HTTP | Axios |
| Backend | Express.js 4 |
| Database | MongoDB + Mongoose |
| Email | Nodemailer |
| Routing | React Router v6 |
