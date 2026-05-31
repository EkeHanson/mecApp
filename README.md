# Mechanical App Solution

## Your Trusted Auto Repair Partner — Anywhere, Anytime

Mechanical App Solution is a smart automobile service platform that connects vehicle owners with verified and professional mechanics across Nigeria.

The platform enables customers to book mechanics on-demand, track arrivals in real-time, communicate directly with service providers, make secure payments, and receive quality-assured repairs under a transparent and trusted ecosystem.

---

# 🚀 Landing Page Module (Frontend)

## Mechanical App Solution — Landing Page

This repo contains a modern, responsive, and production-ready landing page built with React, Vite, Tailwind CSS, and Framer Motion.

### Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run development server

```bash
npm run dev
```

---

## Production Build

```bash
npm run build
```

---

## Deployment

This project includes deploy configuration for Netlify and Vercel.

- **Netlify:** deploy the repo and Netlify will use `netlify.toml` to build `dist`.
- **Vercel:** deploy with the included `vercel.json` for a static build.

### Netlify

```bash
npm run build
```

Then point Netlify to the `dist` folder.

### Vercel

```bash
vercel deploy --prod
```

---

### Design Notes

* Mobile-first responsive design
* Fully accessible UI/UX structure
* Optimized for fast loading and performance
* Tailwind CSS utility-first styling
* Framer Motion micro-interactions and animations
* Clean, enterprise-grade UI inspired by Uber, Stripe, and Flutterwave

---

# Mission

Our mission is to make vehicle repairs faster, safer, transparent, and stress-free for every vehicle owner.

We are building a technology-driven automotive service ecosystem that eliminates fake mechanics, hidden charges, poor workmanship, and counterfeit spare parts.

---

# Problem Statement

Vehicle owners frequently experience:

* Difficulty finding trusted mechanics
* Poor quality repairs
* Fake or unqualified technicians
* Lack of pricing transparency
* Delayed service delivery
* Counterfeit spare parts
* No real-time service tracking
* Limited accountability after repairs

Mechanical App Solution solves these problems through technology, verification, tracking, supervision, and secure payments.

---

# Key Features

## Customer Features

* Authentication & OTP Verification
* Vehicle Management
* Mechanic Booking
* Live GPS Tracking
* In-App Chat
* Secure Escrow Payments
* Ratings & Reviews

## Mechanic Features

* Verified Registration
* Job Requests & Acceptance
* Location Sharing
* Earnings Dashboard
* Service Radius Control

## Engineer Features

* Repair Auditing
* Diagnosis Verification
* Quality Assurance Oversight

## Admin Features

* User & Mechanic Verification
* Job Monitoring
* Analytics Dashboard
* Dispute Resolution

---

# MVP Scope (Phase 1)

* Customer onboarding
* Mechanic onboarding
* Vehicle management
* Booking system
* GPS tracking
* Payments (escrow)
* Ratings & reviews
* Admin dashboard

---

# Technology Stack

## Frontend

* React
* Vite
* Tailwind CSS
* Framer Motion
* Axios
* React Router

## Backend

* Django
* Django REST Framework
* PostgreSQL
* Redis
* Django Channels (WebSockets)

## Integrations

* Google Maps API
* Paystack / Flutterwave
* Firebase Notifications

---

# System Overview

```text
React Frontend
      ↓
Django REST API
      ↓
PostgreSQL + Redis
      ↓
WebSockets (Real-time tracking & chat)
```

---

# Setup Instructions

## Backend Setup

```bash
git clone <repo-url>
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

---

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

---

# Environment Variables

## Backend

```env
DEBUG=True
SECRET_KEY=
DATABASE_URL=
REDIS_URL=

PAYSTACK_SECRET_KEY=
PAYSTACK_PUBLIC_KEY=

GOOGLE_MAPS_API_KEY=
```

## Frontend

```env
VITE_API_URL=
VITE_GOOGLE_MAPS_API_KEY=
VITE_PAYSTACK_PUBLIC_KEY=
```

---

# Pilot Launch

## Initial City

Port Harcourt, Nigeria

## Expansion Plan

* Lagos
* Abuja

## Success Targets

* 10+ verified mechanics
* 50+ beta users
* <5 min response time
* 4.5+ rating target

---

# Vision

To build Nigeria’s most trusted automobile service ecosystem powered by transparency, trust, and technology.
