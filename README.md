This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## The Garage HQ — Project & Client Management Website

A Next.js website for managing projects and clients with markdown parsing and 3D model viewing capabilities. The site displays work/portfolio items, client information, and services using markdown data files and supports viewing STL/GLB 3D models.

### Features

- **Markdown-based content**: Projects and clients stored as markdown files in `/data/` directory
- **3D model viewing**: Supports STL and GLB files for product visualization
- **Gallery modals**: Interactive image galleries for project showcases
- **Custom typography**: Uses IBMPlexMono and FuturaPT fonts
- **Responsive design**: Built with Tachyons CSS framework

### Project Structure

```
/workspace/repo/
├── components/          # React components
│   ├── sections/        # Carousel, GalleryModal
│   ├── layouts/         # Layout, ProjectsLayout
│   ├── MarkdownRenderer.jsx
│   ├── STLViewer.jsx
│   ├── Box.jsx
│   ├── NavigationMenu.jsx
│   ├── ContactFooter.jsx
│   ├── Overlay.jsx
│   └── Meta.jsx
├── data/                # Markdown content
│   ├── clients/         # Client markdown files
│   └── projects/        # Project markdown files
├── lib/                 # Utility libraries
│   ├── markdown.js      # Markdown parsing with remark
│   └── documents.js     # Document management
├── pages/               # Next.js pages
│   ├── index.jsx        # Homepage
│   ├── about.jsx        # About page
│   ├── services.jsx     # Services page
│   ├── work/index.jsx   # Work listing
│   ├── work/[slug].jsx  # Individual work page
│   ├── projects/index.jsx # Projects listing
│   ├── projects/[slug].jsx # Individual project page
│   └── 404.jsx          # 404 page
├── public/              # Static assets
│   ├── scans/           # 3D models (GLB)
│   ├── photos/          # Project photos
│   └── fonts/           # Custom fonts
├── styles/              # CSS files
│   └── globals.css
└── package.json
```

## Getting Started

### Prerequisites

- Node.js 16.x or later
- Yarn package manager

### Installation

1. Clone the repository:
```bash
cd /workspace/repo
```

2. Install dependencies:
```bash
npm install -g yarn 2>&1 | tail -3 && yarn install 2>&1 | tail -5
```

### Development

Run the development server:

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `pages/index.js`. The page auto-updates as you edit the file.

[API routes](https://nextjs.org/docs/api-routes/introduction) can be accessed on [http://localhost:3000/api/hello](http://localhost:3000/api/hello). This endpoint can be edited in `pages/api/hello.js`.

The `pages/api` directory is mapped to `/api/*`. Files in this directory are treated as [API routes](https://nextjs.org/docs/api-routes/introduction) instead of React pages.

### Available Scripts

**Development**

```bash
npm run dev
```

**Build**

```bash
npm run build
```

**Production**

```bash
npm run start
```

**Linting**

```bash
npm run lint
```

### Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

### Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.

## Testing

### Test Setup

This project uses Jest for testing. To run tests:

```bash
npm test
```

### Test Files

Test files should be placed in a `tests/` directory and follow the naming convention `*.test.js` or `*.spec.js`.

### Running Specific Tests

To run a specific test file:

```bash
npm test -- tests/your-test-file.js
```

## Contributing

### Adding New Projects

1. Create a markdown file in `/data/projects/`:
```markdown
---
title: "My Project"
slug: "my-project"
date: "2024-01-01"
---

# My Project Title

Project description here...
```

2. Add the project to `/data/projects/index.json`:
```json
[
  {
    "title": "My Project",
    "slug": "my-project",
    "date": "2024-01-01"
  }
]
```

### Adding 3D Models

Place STL or GLB files in `/public/scans/` directory. The `STLViewer` component will automatically load them.

### Styling

This project uses Tachyons CSS framework. Add custom styles in `/styles/globals.css`.

## Dependencies

### Production

- **next**: 11.1.2 - React framework
- **react**: 17.x - UI library
- **react-dom**: 17.x - React DOM renderer
- **three**: 0.132.2 - 3D graphics library
- **remark-parse**: Markdown parser
- **remark-prism**: Syntax highlighting
- **unified**: Markdown processing pipeline
- **tachyons**: CSS framework

### Development

- **eslint**: 7.32.0 - Code linting
- **eslint-config-next**: 11.1.2 - Next.js ESLint config

