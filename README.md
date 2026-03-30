# Developer Portfolio

A modern, animated portfolio website built with Next.js 14, React, Framer Motion, and Three.js.

## Features

- ⚡ **Next.js 14** with App Router
- 🎨 **Tailwind CSS** for styling
- 🎭 **Framer Motion** for smooth animations
- 🌐 **Three.js** for 3D effects
- 📱 Fully responsive design
- ♿ Accessible and SEO-friendly

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open [http://localhost:3000](http://localhost:3000)** in your browser.

## Customization

### Personal Information
Edit `src/data/personalInfo.ts` to update:
- Name and title
- Email and location
- Social media links
- Stats

### Skills
Edit `src/data/skills.ts` to add/modify your skills and proficiency levels.

### Projects
Edit `src/data/projects.ts` to showcase your work.

### Images
Add your images to `public/images/`:
- Profile photo: `profile.jpg`
- Project screenshots: `project-1.jpg`, `project-2.jpg`, etc.

## Project Structure

```
src/
├── app/                 # Next.js app router
├── components/          # React components
│   ├── Hero/           # Hero section with 3D background
│   ├── About/          # About section
│   ├── Skills/         # Skills showcase
│   ├── Projects/       # Project cards
│   ├── Contact/        # Contact form
│   ├── Navigation/     # Navbar
│   ├── Footer/         # Footer
│   └── shared/         # Shared components
├── data/               # Content data files
└── lib/                # Utilities and animations
```

## Deployment

Deploy easily with [Vercel](https://vercel.com):

```bash
npm run build
```

Or connect your GitHub repository to Vercel for automatic deployments.

## License

MIT License
