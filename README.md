# Luxe Restaurant Website

A premium restaurant website showcasing fine dining excellence with modern web technologies. Built as a demo for restaurant clients featuring elegant design, interactive menu, gallery, location information, and reservation system.

## 🌟 Features

- **Elegant Hero Section**: Animated hero with floating particles and smooth scrolling
- **Interactive Menu**: Categorized menu with high-quality food images and pricing
- **Photo Gallery**: Beautiful gallery showcasing food and ambiance
- **Location & Hours**: Embedded Google Maps with contact information
- **Reservation System**: Complete booking form with validation
- **Responsive Design**: Mobile-first approach with smooth animations
- **Dark/Light Theme**: Theme provider for customizable appearance

## 🛠️ Tech Stack

- **Framework**: Next.js 16
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: Radix UI (Accordion, Dialog, Dropdown, etc.)
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Fonts**: Google Fonts (Playfair Display, Lato)
- **Analytics**: Vercel Analytics

## 📦 Dependencies

### Core Dependencies

- `next`: ^16.0.10
- `react`: ^19.2.0
- `react-dom`: ^19.2.0
- `typescript`: ^5
- `tailwindcss`: ^4.1.9

### UI & Animation

- `@radix-ui/*`: Various UI primitives
- `framer-motion`: ^12.27.0
- `lucide-react`: ^0.454.0
- `class-variance-authority`: ^0.7.1
- `clsx`: ^2.1.1
- `tailwind-merge`: ^3.3.1

### Forms & Validation

- `react-hook-form`: ^7.60.0
- `@hookform/resolvers`: ^3.10.0
- `zod`: ^3.25.76

### Additional Features

- `@vercel/analytics`: ^1.3.1
- `embla-carousel-react`: ^8.5.1
- `input-otp`: ^1.4.1
- `react-day-picker`: ^9.8.0
- `recharts`: ^2.15.4
- `sonner`: ^1.7.4

## 🚀 Getting Started

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd restaurant-website
   ```

2. **Install dependencies**

   ```bash
   pnpm install
   # or
   npm install
   # or
   yarn install
   ```

3. **Run the development server**

   ```bash
   pnpm dev
   # or
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📜 Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm lint` - Run ESLint

## 🏗️ Project Structure

```
restaurant-website/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── ui/           # Reusable UI components
│   ├── contact.tsx   # Contact & reservation form
│   ├── footer.tsx    # Site footer
│   ├── gallery.tsx   # Photo gallery
│   ├── hero.tsx      # Hero section
│   ├── location.tsx  # Location & hours
│   ├── menu.tsx      # Interactive menu
│   └── navigation.tsx # Navigation header
├── hooks/            # Custom React hooks
├── lib/
│   └── utils.ts      # Utility functions
└── public/           # Static assets
```

## 🎨 Design System

### Colors

- Primary: Gold (#D4AF37)
- Secondary: Burgundy (#8B2635)
- Background: Cream (#FFF1EE)
- Text: Dark Brown (#2a1a12)

### Typography

- Headings: Playfair Display
- Body: Lato
- Font weights: 400, 700

### Animations

- Framer Motion for smooth transitions
- CSS animations for gradients and particles
- Hover effects and micro-interactions

## 📱 Components Overview

### Navigation

- Fixed header with smooth scroll navigation
- Mobile-responsive hamburger menu
- Brand logo and navigation links

### Hero Section

- Full-screen hero with background image
- Animated particles and floating icons
- Call-to-action buttons
- Gradient text effects

### Menu

- Tabbed interface for different categories
- Food images with descriptions and prices
- Hover animations and smooth transitions

### Gallery

- Grid layout with hover effects
- Category-based image organization
- Lightbox-style interactions

### Location

- Embedded Google Maps
- Contact information cards
- Operating hours display

### Contact/Reservation

- Multi-step form with validation
- Success state handling
- Contact information display

### Footer

- Social media links
- Quick navigation links
- Copyright and branding

## 🔧 Configuration

### Next.js Config

- TypeScript error ignoring for build
- Image optimization disabled
- Custom webpack configuration

### Tailwind Config

- Custom color palette
- Extended spacing and typography
- Animation utilities

### TypeScript

- Strict mode enabled
- Path aliases configured (@/\*)
- Next.js plugin integration

## 📊 Performance

- Optimized images with Next.js Image component
- Lazy loading for components
- Minimal bundle size with tree shaking
- Fast loading with static generation

## 🌐 Deployment

This project is optimized for deployment on Vercel:

1. Push to GitHub
2. Connect repository to Vercel
3. Deploy automatically on push

### Environment Variables

No environment variables required for basic functionality.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Contact

For questions or support, please contact:

- Email: info@luxerestaurant.com
- Phone: +1 (212) 555-1234
- Address: 123 Culinary Lane, Manhattan, New York 10001

---

_Built with ❤️ for exceptional dining experiences_
