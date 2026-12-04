# Aarogya Dhara — Naturopathy Wellness Center Website Template

A clean, responsive, bilingual (English & Hindi) frontend-only React + Vite + Tailwind CSS website template for **Aarogya Dhara Naturopathy Wellness Center**, Jashpur.

## Tech Stack
- **React 19** + **Vite**
- **React Router DOM** (`BrowserRouter` with lazy-loaded routes)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Lucide React** icons

## Project Structure
- `src/data/` — Centralized local structured content (`siteInfo.js`, `servicesData.js`, `doctorData.js`, `galleryData.js`, `media.js`, `translations.js`)
- `src/services/enquiryService.js` — Separated frontend-only simulation handlers for appointment and contact enquiries (ready to swap with a REST API or Supabase client later)
- `src/context/LanguageContext.jsx` — Global EN / HI language switcher state
- `src/components/` — Reusable UI and layout components (`Navbar`, `Footer`, `HeroSection`, `ServiceCard`, `DoctorCard`, `GalleryGrid`, `AppointmentForm`, `ContactForm`, `ContactSection`, `WhatsAppButton`, `LanguageSwitcher`, `Breadcrumbs`, `SectionHeading`, `SeoHead`, `ScrollToTop`)
- `src/pages/` — All pages (`HomePage`, `AboutPage`, `ServicesPage`, `ServiceDetailPage`, `DoctorPage`, `GalleryPage`, `ContactPage`, `PrivacyPolicyPage`, `TermsPage`, `NotFoundPage`)
- `public/images/` — Local wellness and therapy imagery referenced via `src/data/media.js`

## Scripts
```bash
npm install
npm run dev
npm run build
npm run preview
```
