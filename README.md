# Sorna Alagu Catering — Premium Website

An elegant, luxury South Indian catering website engineered for **Sorna Alagu Catering**. Built with traditional South Indian hospitality blended with modern premium agency aesthetics.

---

## 🌟 Brand & Visual Identity

- **Business Name:** Sorna Alagu Catering
- **Tagline:** Authentic Flavours • Exceptional Hospitality
- **Headline:** Every Celebration Deserves A Feast
- **Location:** Amravathi Pudhur, Tamil Nadu
- **WhatsApp & Phone:** +91 9688342430
- **Direct WhatsApp URL:** `https://wa.me/919688342430`

### Color Palette
- **Deep Maroon:** `#651C27` (Primary Luxury Tone)
- **Luxury Gold:** `#C9A45C` (Strategic Accents & Highlights)
- **Warm Cream:** `#FFF8ED` (Warm Backgrounds & Soft Surfaces)
- **Dark Brown:** `#30231D` (Body Typography & Contrasts)
- **Pure White:** `#FFFFFF` (Card Bases & Clear Visuals)

### Typography
- **Headings:** *Playfair Display* (Serif elegance and editorial gravitas)
- **Body & UI:** *Poppins* (Crisp, modern, readable sans-serif)

---

## 🚀 Tech Stack

- **React 18** (Modern functional components)
- **Vite 6** (Blazing fast bundling & HMR)
- **Tailwind CSS 3** (Custom extended design tokens)
- **Framer Motion** (Fluid, accessible, performant entrance and interaction animations)
- **Lucide React** (Clean, minimalist luxury iconography)

---

## 📂 Project Structure

```text
├── public/
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Sticky glass/maroon navbar with mobile drawer
│   │   ├── Hero.jsx            # Cinematic banana-leaf hero with dark overlay & CTAs
│   │   ├── About.jsx           # Split layout editorial storytelling & quality pillars
│   │   ├── Services.jsx        # 6 Event catering showcase cards with preselection
│   │   ├── Menu.jsx            # 9 Category tabs with food cards & WhatsApp menu request
│   │   ├── WhyChooseUs.jsx     # 6 Core quality commitments with Lucide icons
│   │   ├── Gallery.jsx         # Categorized photo grid with keyboard-accessible Lightbox
│   │   ├── Testimonials.jsx    # Elegant placeholder showcase for verified client reviews
│   │   ├── CTA.jsx             # Cinematic high-converting quote section
│   │   ├── EnquiryForm.jsx     # Validated form with direct WhatsApp message generator
│   │   ├── Contact.jsx         # Verified contact channels & Amravathi Pudhur location
│   │   └── Footer.jsx          # Deep maroon footer with quick links and copyright
│   ├── data/
│   │   └── cateringData.js     # Centralized verified data store
│   ├── App.jsx                 # Application layout & floating WhatsApp action
│   ├── main.jsx                # React root mount
│   └── index.css               # Design tokens, custom scrollbars, and gold sheen utilities
├── index.html                  # SEO tags, Open Graph, Favicon, JSON-LD schema
├── tailwind.config.js          # Brand colors and typography config
├── vite.config.js              # Vite config
├── netlify.toml                # Netlify deployment rules & security headers
├── vercel.json                 # Vercel deployment rules & caching headers
└── package.json
```

---

## 🛠️ Local Development

### 1. Prerequisites
- Node.js (v18 or higher recommended)
- npm (v9 or higher)

### 2. Install Dependencies
```bash
npm install
```

### 3. Run Development Server
```bash
npm run dev
```
The website will start at `http://localhost:3000`.

### 4. Build for Production
```bash
npm run build
```
Creates an optimized, tree-shaken static production bundle in `dist/`.

### 5. Preview Production Build
```bash
npm run preview
```

---

## 🌐 Deployment Instructions

This website is **100% frontend-only**. It requires **no backend server, no database, no environment variables, and zero paid APIs**.

### Deploy to Netlify

#### Option A: Netlify Git Integration
1. Push this project to your GitHub, GitLab, or Bitbucket repository.
2. In Netlify, click **"Add new site"** > **"Import an existing project"**.
3. Select your repository.
4. Settings will automatically detect:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
5. Click **"Deploy site"**.

#### Option B: Netlify Drag & Drop
1. Run `npm run build` locally.
2. Drag the generated `dist` folder into the Netlify Drop interface at [app.netlify.com/drop](https://app.netlify.com/drop).

The included `netlify.toml` automatically configures SPA routing rewrites and browser caching headers.

---

### Deploy to Vercel

#### Option A: Vercel Git Integration
1. Push this repository to GitHub.
2. Go to [vercel.com](https://vercel.com) and click **"Add New Project"**.
3. Import the repository.
4. Framework Preset will auto-detect **Vite**.
5. Build settings:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
6. Click **"Deploy"**.

#### Option B: Vercel CLI
```bash
npm i -g vercel
vercel
```

The included `vercel.json` ensures full compatibility with client-side SPA routing.

---

## 📱 Interactive Features

1. **Working WhatsApp Enquiry Delivery:**
   - Validates Indian 10-digit mobile numbers, valid emails, and required details.
   - Formats a clear structured inquiry message with event type, date, location, guest count, and food preferences.
   - Launches `https://wa.me/919688342430` with the pre-filled message.
   - Displays a confirmation modal with a manual "Copy Details" fallback.

2. **Full-Featured Food & Event Lightbox:**
   - Categorized by Weddings, Traditional Meals, Buffets, and Specialties.
   - Modal viewer with previous/next arrows, counter, and keyboard shortcuts (`ArrowLeft`, `ArrowRight`, `Escape`).

3. **Event Preselection Flow:**
   - Clicking *"Enquire For This Event"* on any service card automatically preselects that service in the inquiry form and scrolls smoothly to it.

4. **SEO & Structured Data:**
   - Google-compliant `LocalBusiness` schema (JSON-LD) with verified coordinates and telephone.
   - Open Graph tags and meta descriptions for social sharing.

---

## 📄 License & Copyright

© 2026 Sorna Alagu Catering. All Rights Reserved.
