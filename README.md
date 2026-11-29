# Nepal Treks & Expeditions

Premium full-stack Himalayan trekking, tourism, and expedition booking platform.

## Tech Stack

- **Frontend**: Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS
- **Backend**: Next.js Route Handlers, Prisma ORM, PostgreSQL
- **Auth**: Auth.js (NextAuth v5) with role-based access
- **Storage**: Cloudinary
- **Email**: Nodemailer
- **Animation**: GSAP + Lenis (ready for integration)
- **UI**: Custom design system + Radix primitives

## Brand Identity

- Primary Forest Green: `#173D32`
- Dark Forest: `#102820`
- Warm Cream: `#F6F3EA`
- Mountain Sand: `#D6C5A5`
- Gold Accent: `#C69A55`

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

```bash
cp .env.example .env
```

Edit `.env` and set your `DATABASE_URL` (Neon, Supabase, or local PostgreSQL).

### 3. Database setup

```bash
npx prisma generate
npx prisma db push
npm run db:seed
```

### 4. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Default Admin Account

After seeding:

- **Email**: `admin@nepaltreks.com`
- **Password**: `Admin@123456`

> Change this password immediately in production.

## Project Structure

```
src/
├── app/                    # App Router pages & API routes
│   ├── (public pages)
│   ├── admin/              # Admin dashboard
│   └── api/                # REST API endpoints
├── components/
│   ├── layout/             # Navbar, Footer
│   ├── home/               # Homepage sections
│   ├── packages/           # Package components
│   ├── booking/            # Booking forms
│   ├── admin/              # Admin components
│   └── ui/                 # Reusable UI primitives
├── lib/
│   ├── db/                 # Prisma client
│   ├── auth/               # Auth configuration
│   ├── validation/         # Zod schemas
│   └── utils.ts
prisma/
├── schema.prisma           # Full database schema
└── seed.ts                 # Sample data
```

## Features Implemented

### Public Website
- Cinematic homepage with featured destinations & packages
- Dynamic destination listing & detail pages
- Trekking package listing & comprehensive detail pages
- Full itinerary, inclusions/exclusions, FAQs
- Working booking request form (saves to DB)
- Contact / enquiry form (saves to DB)
- Responsive design (mobile / tablet / desktop)
- Premium brand design system

### Database
- Complete Prisma schema with all major models
- Relations, indexes, enums
- Seed data for destinations, packages, itineraries, reviews, team

### API
- `POST /api/bookings` – create booking requests
- `GET /api/bookings` – list bookings
- `POST /api/enquiries` – submit enquiries

### Admin (Foundation)
- Schema supports full admin operations
- Role-based system (SUPER_ADMIN, ADMIN, MANAGER, etc.)

## Next Steps to Complete

1. **Auth.js setup** – protect `/admin` routes
2. **Admin dashboard pages** – CRUD for packages, destinations, bookings, enquiries
3. **GSAP animations** – preloader, hero, ScrollTrigger, Lenis
4. **Cloudinary integration** – image uploads in admin
5. **Email notifications** – booking confirmations
6. **Blog CMS**
7. **Payment recording**
8. **Reports & analytics**

## Deployment

### Vercel + Neon (Recommended)

1. Create a Neon PostgreSQL database
2. Push the repo to GitHub
3. Import project in Vercel
4. Add environment variables
5. Deploy

```bash
npx prisma migrate deploy
npm run db:seed   # optional for demo data
```

## License

Private – All rights reserved.
