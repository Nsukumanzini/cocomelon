# 🎨 Cocomelon Dyondzo Academy - Website

A modern, vibrant, and interactive website for Cocomelon Dyondzo Academy preschool, built with cutting-edge web technologies and stunning animations.

## 📖 Project Overview

Cocomelon Dyondzo Academy is a fully responsive Next.js 14 website featuring:

- **Beautiful Candy Pop Design** - Purple, Teal, and Pink color scheme with playful gradients
- **Smooth Animations** - Framer Motion powered transitions and interactive elements
- **Multi-Page Architecture** - Home, About, Programs, Contact, and Enrollment pages
- **Interactive Components** - 3D tilt effects, flip cards, scroll-triggered animations, and confetti celebrations
- **Modern UX Features** - Custom 404 page, loading states, scroll progress indicator, and smooth page transitions
- **Form Wizards** - Multi-step enrollment form with validation
- **Responsive Design** - Optimized for mobile, tablet, and desktop

## 🛠️ Tech Stack

- **Framework:** [Next.js 14](https://nextjs.org/) (App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Special Effects:** [Canvas Confetti](https://www.npmjs.com/package/canvas-confetti)
- **Fonts:** Google Fonts (Fredoka, Nunito, Patrick Hand)

## 🚀 Installation

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Setup Instructions

1. **Clone or download the project**
   ```bash
   cd cocomelon_academy
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm run start
```

## 📁 Folder Structure

```
cocomelon_academy/
├── app/                      # Next.js App Router pages
│   ├── about/                # About Us page
│   ├── contact/              # Contact page
│   ├── enroll/               # Enrollment wizard
│   ├── programs/             # Programs & Curriculum page
│   ├── layout.tsx            # Root layout with fonts and metadata
│   ├── template.tsx          # Page transition wrapper
│   ├── page.tsx              # Home page
│   ├── loading.tsx           # Global loading state
│   ├── not-found.tsx         # Custom 404 page
│   └── globals.css           # Global styles and custom CSS
│
├── components/               # Reusable React components
│   ├── Hero.tsx              # Homepage hero section
│   ├── HomeContent.tsx       # Homepage main content
│   ├── Navbar.tsx            # Navigation bar
│   ├── Footer.tsx            # Footer with newsletter
│   ├── PageTransition.tsx    # Page transition animation wrapper
│   └── ScrollProgress.tsx    # Scroll progress indicator
│
├── public/                   # Static assets (images, icons)
│   └── (add your images here)
│
├── .github/                  # GitHub configuration
│   └── copilot-instructions.md
│
├── next.config.ts            # Next.js configuration
├── tailwind.config.ts        # Tailwind CSS configuration
├── tsconfig.json             # TypeScript configuration
└── package.json              # Project dependencies
```

## 🎨 Customization

### Changing Colors

The website uses a "Candy Pop" color palette defined in `app/globals.css`:

```css
@theme {
  --color-candy-purple: #9333ea;
  --color-candy-teal: #06b6d4;
  --color-candy-pink: #ec4899;
  --color-candy-yellow: #fbbf24;
}
```

To change the color scheme:

1. Open `app/globals.css`
2. Modify the color values in the `@theme` section
3. The colors are used throughout the site via Tailwind classes like:
   - `text-candy-purple`
   - `bg-candy-teal`
   - `border-candy-pink`

### Customizing Fonts

Fonts are configured in `app/layout.tsx`:

- **Fredoka** - Used for headings and playful text
- **Nunito** - Body text and general content
- **Patrick Hand** - Handwritten elements (signatures, notes)

To change fonts, update the imports in `app/layout.tsx` with your preferred Google Fonts.

### Modifying Content

- **Homepage:** Edit `app/page.tsx`, `components/Hero.tsx`, and `components/HomeContent.tsx`
- **About Page:** Edit `app/about/page.tsx`
- **Programs Page:** Edit `app/programs/page.tsx`
- **Contact Page:** Edit `app/contact/page.tsx`
- **Enrollment Page:** Edit `app/enroll/page.tsx`

## 🖼️ Image Placeholder Note

⚠️ **IMPORTANT:** This project currently uses placeholder images from Unsplash and Pravatar.

**To use your own images:**

1. **Add your images** to the `public/` folder:
   ```
   public/
   ├── images/
   │   ├── hero-kids.jpg
   │   ├── classroom.jpg
   │   ├── playground.jpg
   │   └── teachers/
   │       ├── teacher-1.jpg
   │       └── teacher-2.jpg
   ```

2. **Update image sources** in the code by finding and replacing URLs:
   - Search for `https://images.unsplash.com` in all files
   - Replace with your local image paths: `/images/your-image.jpg`
   - Search for `https://i.pravatar.cc` for avatar placeholders

3. **Example replacement:**
   ```tsx
   // Before
   <img src="https://images.unsplash.com/photo-123..." />
   
   // After
   <img src="/images/hero-kids.jpg" />
   ```

4. **Optimize images** for web (recommended: WebP format, compressed)

## ✨ Key Features

### Homepage
- Animated hero with typewriter effect and 3D tilt
- Infinite marquee with key features
- About section with animated counters
- Bento grid features with hover effects
- Day-in-the-life scroll timeline
- Testimonial carousel
- FAQ accordion
- Interactive CTA with progress bar

### About Page
- 3D flip cards for Mission & Vision
- Mouse spotlight effect on core values
- Team member cards with grayscale-to-color hover
- Principal's message with animated signature
- Masonry-style facilities gallery
- Certification badges

### Programs Page
- Interactive age filter
- Multi-tab interface with smooth transitions
- Animated skill bars
- Daily routine timeline
- Extramural activities with 360° rotation
- Pricing plans with monthly/yearly toggle
- Supply list accordion
- Floating CTA button

### Contact & Enrollment
- Floating label form inputs
- Multi-step enrollment wizard
- Form validation with shake animation
- Progress bar indicator
- File upload interface
- Confetti celebration on submission
- Success confirmation screen

### Global Features
- Smooth page transitions
- Scroll progress bar
- Custom 404 page
- Loading animation
- Custom scrollbar styling
- Smooth scroll behavior
- Custom text selection colors

## 🐛 Known Issues

- All Tailwind gradient classes show ESLint warnings suggesting `bg-linear-*` instead of `bg-gradient-*`. These are cosmetic warnings and don't affect functionality.
- The build will succeed without errors despite these warnings.

## 📝 License

This project is proprietary and belongs to Cocomelon Dyondzo Academy.

## 🤝 Support

For questions or support, please contact the development team or refer to the Next.js documentation at [nextjs.org/docs](https://nextjs.org/docs).

---

**Built with ❤️ for Cocomelon Dyondzo Academy**
