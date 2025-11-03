# LEO AI Fashion – Virtual Fitting Room

A luxury AI-powered fashion website featuring virtual fitting room and color advisor capabilities.

## Features

- **Hero Section**: Stunning gold-themed landing with LEO logo
- **AI Virtual Fitting Room**: Upload your photo and outfit to see AI-powered try-on results
- **AI Color Advisor**: Get personalized color recommendations based on your features
- **Luxury Design**: Black background with gold metallic accents
- **Responsive**: Works beautifully on mobile and desktop

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Sharp (Image Processing)
- Vercel (Deployment)

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the website.

### Build

```bash
npm run build
```

### Production

```bash
npm start
```

## Deployment

This project is optimized for Vercel deployment:

1. Push your code to GitHub
2. Import the repository in Vercel
3. Deploy automatically

Or use Vercel CLI:

```bash
vercel
```

## Environment Variables

No environment variables required for basic functionality.

## Project Structure

```
/vercel/sandbox/
├── app/
│   ├── api/
│   │   ├── try-on/route.ts       # Virtual fitting room API
│   │   └── color-advisor/route.ts # Color advisor API
│   ├── layout.tsx                 # Root layout
│   ├── page.tsx                   # Home page
│   └── globals.css                # Global styles
├── components/
│   ├── Hero.tsx                   # Hero section
│   ├── VirtualFittingRoom.tsx     # Fitting room component
│   ├── ColorAdvisor.tsx           # Color advisor component
│   └── Footer.tsx                 # Footer with social links
├── public/                        # Static assets
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.ts
```

## Contact

- Instagram: [@leo.ai.fashion](https://www.instagram.com/leo.ai.fashion?igsh=ZHRldmx1MnY5N3B6)
- WhatsApp: [Contact Us](https://wa.link/hj4mls)
- Location: [Visit Us](https://maps.app.goo.gl/i3eA3ctDyJje1Mty7)

## License

© 2025 LEO AI & Innovation Code. All Rights Reserved.
