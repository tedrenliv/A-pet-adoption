# PawPals - Pet Adoption App

A mobile-first pet adoption platform built with React, Supabase, and Google Gemini AI. Browse adoptable pets, submit adoption applications with AI-enhanced text, volunteer for roles, and manage your pets.

## Tech Stack

- **Frontend:** React 19, TypeScript, Tailwind CSS
- **Routing:** React Router DOM (HashRouter)
- **Backend:** Supabase (PostgreSQL, REST API)
- **AI:** Google Gemini API (adoption form text refinement)
- **Build:** Vite

## Getting Started

**Prerequisites:** Node.js 18+

1. Install dependencies:
   ```
   npm install
   ```
2. Create a `.env.local` file with your credentials:
   ```
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   VITE_GEMINI_API_KEY=your_gemini_api_key
   ```
3. Start the dev server:
   ```
   npm run dev
   ```
   The app runs at `http://localhost:3000`.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run preview` | Preview production build |

## Project Structure

```
pawpals-pet-adoption/
├── components/         # Reusable UI components
│   ├── BottomNav.tsx       # Tab navigation bar
│   ├── LoadingSpinner.tsx  # Shared loading indicator
│   ├── PageHeader.tsx      # Reusable page header with back button
│   └── ToggleSwitch.tsx    # Reusable toggle switch
├── screens/            # Page-level components (lazy-loaded)
│   ├── DiscoveryHome.tsx   # Home feed with new arrivals
│   ├── AdoptList.tsx       # Browse adoptable dogs
│   ├── AdoptionForm.tsx    # Multi-step adoption application
│   ├── MyPets.tsx          # User's pet collection
│   ├── Profile.tsx         # User profile & stats
│   ├── Volunteer.tsx       # Volunteer opportunities
│   └── Settings.tsx        # App preferences
├── lib/                # Service clients
│   ├── supabase.ts         # Supabase client
│   └── genai.ts            # Google Gemini AI client (singleton)
├── types/              # TypeScript interfaces
│   └── index.ts            # Pet, VolunteerRole, Application types
├── App.tsx             # Router & layout with code splitting
└── index.tsx           # Entry point
```

## Supabase Tables

| Table | Purpose |
|-------|---------|
| `pets` | Adoptable pet listings |
| `adoption_applications` | User adoption submissions |
| `volunteer_roles` | Available volunteer positions |
| `volunteer_applications` | Volunteer sign-ups |
