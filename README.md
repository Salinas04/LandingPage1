# SaaS Landing Page Template

A modern, responsive SaaS landing page template built with **Next.js 15**, **Tailwind CSS 4**, **TypeScript**, and **Framer Motion**. Perfect for creating professional landing pages for your SaaS products.

![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?style=flat-square&logo=tailwindcss)
![Framer Motion](https://img.shields.io/badge/Framer%20Motion-11-FF0055?style=flat-square&logo=framer)

## 🚀 Features

- **Modern Design**: Clean, minimalist design inspired by leading SaaS companies
- **Fully Responsive**: Optimized for all devices and screen sizes
- **Performance First**: Built with Next.js 15 for optimal performance
- **Smooth Animations**: Beautiful animations powered by Framer Motion
- **TypeScript**: Type-safe development experience
- **Tailwind CSS 4**: Latest version with modern color palette (indigo/slate/white)
- **SEO Optimized**: Proper meta tags and semantic HTML structure
- **Production Ready**: Optimized for deployment and performance

## 📦 What's Included

### Components
- **Hero Section**: Eye-catching header with CTA buttons
- **Features Section**: Showcase your product's key features
- **Pricing Section**: Three-tier pricing plans (Free, Pro, Enterprise)
- **Testimonials**: Customer reviews with ratings
- **Call-to-Action**: Final conversion section
- **Footer**: Comprehensive footer with navigation links

### Pages
- **Landing Page**: Complete SaaS landing page
- **Responsive Layout**: Mobile-first responsive design

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. **Clone or download** this template
2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser** and visit [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 🎨 Customization

### Colors
The template uses a modern indigo and slate color palette. You can customize colors in `src/app/globals.css`:

```css
@theme inline {
  --color-primary-500: #6366f1; /* Change primary color */
  --color-slate-500: #64748b;   /* Change text colors */
}
```

### Content
Update the content in each component file:
- `src/components/Hero.tsx` - Hero section content
- `src/components/Features.tsx` - Features and descriptions
- `src/components/Pricing.tsx` - Pricing plans and features
- `src/components/Testimonials.tsx` - Customer testimonials
- `src/components/CTA.tsx` - Call-to-action content
- `src/components/Footer.tsx` - Footer links and information

### Fonts
The template uses Inter font from Google Fonts. To change the font, update `src/app/layout.tsx`:

```typescript
import { YourFont } from "next/font/google";

const yourFont = YourFont({
  subsets: ["latin"],
  variable: "--font-your-font",
});
```

## 📁 Project Structure

```
saas-landing/
├── src/
│   ├── app/
│   │   ├── layout.tsx        # Root layout with fonts and metadata
│   │   ├── page.tsx          # Main landing page
│   │   └── globals.css       # Global styles and Tailwind config
│   └── components/
│       ├── Hero.tsx          # Hero section
│       ├── Features.tsx      # Features section
│       ├── Pricing.tsx       # Pricing section
│       ├── Testimonials.tsx  # Testimonials section
│       ├── CTA.tsx           # Call-to-action section
│       └── Footer.tsx        # Footer section
├── public/                   # Static assets
├── package.json             # Dependencies and scripts
└── README.md               # This file
```

## 🎭 Animation Details

All components include smooth animations using Framer Motion:
- **Fade-up animations** on scroll
- **Staggered delays** for list items
- **Hover effects** on interactive elements
- **Scale animations** for pricing cards
- **Viewport-triggered animations** for performance

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Deploy with one click

### Other Platforms
This template works with any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- DigitalOcean App Platform

## 🎯 Use Cases

Perfect for:
- SaaS product launches
- Software landing pages
- API documentation sites
- Digital product marketing
- Startup websites
- Service-based businesses

## 📝 License

This project is licensed under the MIT License - see the [LICENSE.txt](LICENSE.txt) file for details.

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests
- Improve documentation

## 💡 Tips

- Replace placeholder images with your own product screenshots
- Update meta tags in `layout.tsx` for SEO
- Customize the color scheme to match your brand
- Add your own testimonials and pricing
- Consider adding a contact form
- Implement analytics tracking

## 🔧 Tech Stack

- **Framework**: Next.js 15
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion 11
- **Font**: Inter (Google Fonts)
- **Icons**: Heroicons (SVG)

---

**Built with ❤️ using modern web technologies**

Ready to launch your SaaS? Start customizing this template today!
