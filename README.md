# 🚀 Roohia's Portfolio

A modern, conversion-focused portfolio website built with Next.js 16, showcasing full-stack development and AI engineering expertise.

[![Next.js](https://img.shields.io/badge/Next.js-16.2.2-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2.4-61DAFB?style=for-the-badge&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)

## ✨ Features

- **Modern Design** - Clean, professional UI with smooth animations using Framer Motion
- **Fully Responsive** - Optimized for all devices from mobile to desktop
- **Performance Optimized** - Built with Next.js 16 and Turbopack for blazing-fast builds
- **SEO Ready** - Proper meta tags and semantic HTML structure
- **Interactive Components** - Engaging animations and micro-interactions
- **Contact Form** - Integrated contact form for client inquiries
- **Project Showcase** - Display of 5+ production-ready projects
- **Skills Section** - Comprehensive tech stack visualization

## 🛠️ Tech Stack

### Frontend
- **Framework:** Next.js 16.2.2 (App Router)
- **UI Library:** React 19.2.4
- **Language:** TypeScript
- **Styling:** TailwindCSS 3.4
- **Animations:** Framer Motion
- **Icons:** Lucide React, Tabler Icons

### Development Tools
- **Build Tool:** Turbopack
- **Linting:** ESLint
- **Package Manager:** npm

## 🏗️ Architecture Overview

The portfolio follows a **modern component-based architecture** with Next.js App Router, optimized for performance and SEO.

```mermaid
graph TB
    A[Browser] --> B[Next.js App Router]
    B --> C[Layout Component]
    C --> D[Navbar]
    C --> E[Page Components]
    C --> F[Footer]

    E --> G[Hero Section]
    E --> H[About Section]
    E --> I[Services Section]
    E --> J[Projects Section]
    E --> K[Skills Section]
    E --> L[How I Work]
    E --> M[Why Hire Me]
    E --> N[Contact Form]

    J --> O[Projects Data]
    O --> P[lib/projects.ts]

    H --> Q[Profile Image]
    Q --> R[public/profiel-image.jpeg]

    style B fill:#7c3aed,color:#fff
    style E fill:#ec4899,color:#fff
    style P fill:#3b82f6,color:#fff
```

### Component Flow

```mermaid
sequenceDiagram
    participant User
    participant Navbar
    participant Sections
    participant Framer Motion
    participant Contact Form

    User->>Navbar: Clicks navigation link
    Navbar->>Sections: Smooth scroll to section
    Sections->>Framer Motion: Trigger scroll animation
    Framer Motion->>User: Display animated content

    User->>Contact Form: Fills form
    Contact Form->>Contact Form: Validates input
    Contact Form->>User: Shows success message
```

### Tech Stack Layers

```mermaid
graph LR
    A[Presentation Layer] --> B[Component Layer]
    B --> C[Data Layer]
    C --> D[Build Layer]

    A --> A1[TailwindCSS]
    A --> A2[Framer Motion]

    B --> B1[React Components]
    B --> B2[TypeScript]

    C --> C1[Static Data]
    C --> C2[Images]

    D --> D1[Next.js]
    D --> D2[Turbopack]

    style A fill:#38B2AC
    style B fill:#61DAFB
    style C fill:#3178C6
    style D fill:#000
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd my-app
```

2. Install dependencies
```bash
npm install
```

3. Run the development server
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
my-app/
├── app/
│   ├── layout.tsx          # Root layout with fonts and metadata
│   ├── page.tsx            # Main page with all sections
│   └── globals.css         # Global styles and Tailwind config
├── components/
│   ├── Navbar.tsx          # Navigation with hamburger menu
│   ├── Hero.tsx            # Hero section with CTA
│   ├── About.tsx           # About section with profile
│   ├── Services.tsx        # Services offered
│   ├── Projects.tsx        # Project showcase
│   ├── Skills.tsx          # Tech stack display
│   ├── HowIWork.tsx        # Work process timeline
│   ├── WhyHireMe.tsx       # Benefits and testimonials
│   ├── Contact.tsx         # Contact form
│   └── Footer.tsx          # Footer with links
├── lib/
│   └── projects.ts         # Project data
├── public/
│   └── profiel-image.jpeg  # Profile image
└── package.json
```

## 🎨 Sections

1. **Hero** - Eye-catching introduction with CTAs
2. **About** - Personal introduction with profile image
3. **Services** - Three main service offerings
4. **Projects** - Showcase of 5 production projects
5. **Skills** - Tech stack with animated ticker
6. **How I Work** - 4-step process timeline
7. **Why Hire Me** - Benefits, trust badges, and testimonials
8. **Contact** - Contact form with location info
9. **Footer** - Social links and quick navigation

## 🎯 Key Features

### Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Touch-friendly interactions on mobile

### Animations
- Scroll-triggered animations using Framer Motion
- Smooth page transitions
- Interactive hover effects
- Animated hamburger menu

### Performance
- Optimized images with Next.js Image component
- Code splitting and lazy loading
- Fast page loads with Turbopack

## 🚢 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Deploy with one click

### Other Platforms

The app can be deployed on any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- Render

## 📝 Customization

### Update Personal Information

1. **Profile Image:** Replace `/public/profiel-image.jpeg`
2. **Projects:** Edit `/lib/projects.ts`
3. **Skills:** Update `SKILLS` object in `/components/Skills.tsx`
4. **Contact Info:** Modify email and location in `/components/Contact.tsx` and `/components/Footer.tsx`
5. **Metadata:** Update SEO info in `/app/layout.tsx`

### Color Scheme

Colors are defined in `tailwind.config.ts`:
- Primary: Purple (#7c3aed)
- Accent: Pink (#ec4899)
- Secondary: Blue (#3b82f6)

## 📧 Contact

- **Email:** roohia@email.com
- **Location:** Karachi, Pakistan
- **Timezone:** PKT (UTC+5)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

Built with ❤️ using Next.js, TypeScript, and Framer Motion
