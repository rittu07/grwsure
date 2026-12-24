# HappyMinds IN - Educational Initiative Portal

HappyMinds IN is a student development and school enrichment initiative by **Grwsure** (Grow Sure Infotech) based in Kanyakumari, Tamil Nadu. It provides activity-based learning programs focused on developing critical life skills—communication, creativity, critical thinking, leadership, and emotional intelligence—in grades 1 to 12.

This repository hosts the official web portal of HappyMinds IN, designed to be modern, visually engaging, responsive, and optimized for performance and SEO.

---

## 🛠️ Technology Stack

The application is built using a modern frontend stack chosen for speed, scalability, visual quality, and interactive performance:

*   **Framework**: **Next.js 16 (App Router)** - Leveraging React Server Components (RSC), optimized routing, static page generation, dynamic layouts, and built-in SEO configurations.
*   **Library**: **React 19** - Utilizing modern React features, client/server rendering models, and state hooks.
*   **Styling & Design System**: **Tailwind CSS v4** - Integrated via `@tailwindcss/postcss` with customized CSS variables for themes (Primary, Secondary, Accent, Slate color scales) and clean utility classes.
*   **Animations**: **Framer Motion 12** - Powering micro-animations, transitions, and layout entries for a premium, alive user interface.
*   **Iconography**: **Lucide React** - High-quality vector icon set.
*   **Language**: **TypeScript 5** - Providing complete type safety for structures, data, and helpers.
*   **Integration Utility**: **Web3Forms API** - Client-side form capture system forwarding school partnership submissions to email without backend dependencies.
*   **Linter**: **ESLint 9** - Enforcing codebase guidelines and modern code patterns.

---

## 📂 Project Architecture

```
happyminds/
├── .github/              # CI/CD workflows and configurations
├── public/               # Static assets (logos, pictures, local resources)
└── src/
    ├── app/              # Next.js App Router Structure
    │   ├── about/        # Details about HappyMinds' story, vision, and mission
    │   ├── blog/         # Parent & Teacher resources/articles with search & categories
    │   ├── contact/      # Contact details, map integrations, and direct message form
    │   ├── events/       # Upcoming seminars, bootcamps, and booking integrations
    │   ├── gallery/      # Visual record of school circles and storytelling sessions
    │   ├── impact/       # Baseline assessments and success metrics
    │   ├── locations/    # Regional branch focus (Kanyakumari / Tamil Nadu)
    │   ├── partnership/  # Campus integration proposals and packages
    │   ├── programs/     # Dynamic/Static pathways for curriculum details
    │   ├── team/         # Trainer profiles and administrative leadership
    │   ├── testimonials/ # Complete index of parent and partner reviews
    │   ├── globals.css   # Main stylesheet containing design system tokens
    │   ├── layout.tsx    # Root layout with fonts, footer, navigation & schema injection
    │   ├── page.tsx      # Main Landing Page containing stats counter and sections
    │   ├── robots.ts     # Search engine crawler policies
    │   └── sitemap.ts    # Dynamic sitemap generator
    ├── components/       # Shared reusable UI elements
    │   ├── CTABanner.tsx        # Call-To-Action component
    │   ├── Counter.tsx          # Numerical counting animation on scroll (framer-motion)
    │   ├── FAQAccordion.tsx     # Animated FAQ disclosure questions
    │   ├── Footer.tsx           # Global site navigation footer
    │   ├── Lightbox.tsx         # Media viewer popup with zoom & slide support
    │   ├── ModalManager.tsx     # Listens to custom events and launches modals
    │   ├── Navbar.tsx           # Responsive mobile-friendly sticky header
    │   ├── ProgramDetailsPage.tsx # Standardized template structure for program options
    │   ├── ProposalModal.tsx    # Multi-step School Partnership proposal form
    │   ├── Testimonials.tsx     # Dynamic sliding testimonial card gallery
    │   └── WhatsAppButton.tsx   # Floating instant connectivity utility
    ├── data/             # Centralized structured static and configuration data
    │   ├── blog.ts       # Main articles schema and storage
    │   ├── events.ts     # Scheduled events configuration
    │   ├── programs.ts   # Core modules and specifications (ChatCircle, etc.)
    │   └── team.ts       # Staff and leadership registry
    └── utils/            # Shared helper functions
        ├── forms.ts      # Web3Forms payload packaging and fetching
        └── modal.ts      # Browser custom event dispatchers for Modal management
```

---

## ✨ Features Implemented

1.  **Vibrant & Interactive Landing Page**:
    *   Hero section with subtle loop video background backdrop.
    *   Dynamic numbers counter that updates as users scroll.
    *   Directory mapping with interactive hover behaviors.
2.  **Modular Curriculums (Programs)**:
    *   Detailed specifications for flagship modules: *ChatCircle* (Grades 4-8), *Story Carpet* (Grades 1-8), and *Reading Club* (Grades 3-8).
    *   Eligibility tags, duration markers, structured outcomes, and visual syllabus checklists.
3.  **Comprehensive School Partnership Hub**:
    *   Structured pricing and trainer package options on the `/partnership` path.
    *   Centralized proposal request form powered by a client-side state engine.
4.  **Multi-Step Proposal Form (`ProposalModal`)**:
    *   Built-in client inputs for contact details, institution name, student strength, region, and target programs.
    *   Connected to Web3Forms for secure form ingestion.
5.  **Interactive Photo & Media Gallery**:
    *   Sleek grid of school interactions.
    *   Features a custom-built, keyboard-navigable Lightbox overlay for zooming in/out and sliding through images.
6.  **Searchable Article Engine (Blog)**:
    *   Provides articles customized for parenting, learning strategies, and screen-time management.
    *   Equipped with category-based tabs and real-time search functionality.
7.  **Dynamic Event Catalog**:
    *   Displays upcoming school bootcamps, teacher development sessions, and workshops.
    *   Schedules, registration states, and interactive links.
8.  **SEO & Discovery Setup**:
    *   Every route sets its title, description, canonical and social tags through `pageMetadata()` in `src/utils/seo.ts`.
    *   JSON-LD for the organization, breadcrumbs, programs and articles, built in the same file.
    *   Dynamic sitemap generation indexing all dynamic program slugs and blog slugs on-the-fly (`sitemap.ts`).

---

## 🛠️ Build and Development Walkthrough

Here is how the website was systematically engineered:

### Phase 1: Foundation & Design Tokens
*   Configured Next.js project with App Router.
*   Constructed `src/app/globals.css` using Tailwind v4. Defined brand color tokens (primary-emerald, secondary-cyan, slate-neutral scales) and configured glassmorphism utilities (`glass-panel`).
*   Loaded premium Google Fonts (`Poppins` for headings, `Inter` for content copy) via the `next/font` optimization engine to eliminate cumulative layout shift (CLS).

### Phase 2: Navigation & Common Elements
*   Built the responsive, backdrop-filtered `Navbar` featuring desktop dropdowns and a collapsible mobile menu.
*   Engineered `Footer` with multi-column lists, address schemas, direct helpline numbers, and legal indicators.
*   Created `ModalManager` to handle global popups dynamically without prop-drilling, using browser-level events (`CustomEvent`).

### Phase 3: Dynamic Data & Content Injection
*   Decoupled content data from the presentation layer. Program descriptions, blog posts, event lists, and staff records were stored as typed TS objects in `src/data/`.
*   Created dynamic page templates like `ProgramDetailsPage.tsx` and custom routing files `[slug]/page.tsx` for programs and blogs to auto-render new records dynamically.

### Phase 4: Custom Form Ingestion
*   Configured the `submitToWeb3Forms` utility in `src/utils/forms.ts` targeting `https://api.web3forms.com/submit`.
*   Embedded input validation inside the `ProposalModal` to collect high-intent school leads and trigger success notifications.

### Phase 5: SEO, Performance & Deployment Optimization
*   Added comprehensive metadata headers to `src/app/layout.tsx`.
*   Implemented a sitemap generator linking program routes, static routes, and blog article slugs to improve search indexation.
*   Included canonical URLs, GoogleBot crawl structures, and viewport definitions.

---

## 🚀 Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org) (v18+ recommended) and npm installed.

### Setup and Running Locally

1.  **Clone the project** and navigate to the directory.
2.  **Install dependencies**:
    ```bash
    npm install
    ```
3.  **Set Environment Variables**:
    Create a `.env.local` file in the root folder and add your Web3Forms access key:
    ```env
    NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=your_web3forms_key_here
    # Public address of the live site; canonicals, sitemap and social tags use it
    NEXT_PUBLIC_SITE_URL=https://grwsure.in/happyminds
    ```
4.  **Run the Development Server**:
    ```bash
    npm run dev
    ```
    Open [http://localhost:3000](http://localhost:3000) on your browser to view the application.

### Available Scripts

In the project directory, you can run:

*   `npm run dev` - Launches the development server with Hot Module Replacement (HMR).
*   `npm run build` - Builds the application for production inside the `.next` directory. It optimizes assets, compiles TypeScript, and prepares pages.
*   `npm run start` - Starts a Node.js production server for the compiled site.
*   `npm run lint` - Runs ESLint to check code quality and find syntax/convention errors.
