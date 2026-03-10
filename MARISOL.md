# MARISOL.md — Pipeline Context

## Project Overview
A Next.js website for managing projects and clients with markdown parsing and 3D model viewing capabilities. The site displays work/portfolio items, client information, and includes STL file viewing with gallery modals. Built with Next.js 11.x, React, Three.js for 3D rendering, and Tachyons CSS framework.

## Build & Run
- **Language**: JavaScript (Node.js 20.x)
- **Framework**: Next.js 11.1.2
- **Docker image**: node:20-slim
- **Install deps**: `yarn install`
- **Run**: `npm run dev` (development), `npm run build` (production build), `npm run start` (production server)

## Testing
- **Test framework**: None configured
- **Test command**: No test script defined in package.json
- **Hardware mocks needed**: N/A (no tests exist)
- **Known test issues**: The project has no test files or Jest configuration. The README incorrectly claims Jest is configured and npm test works. This is a factual error that needs correction.

## Pipeline History
- **2024-01-15**: Initial project setup with Next.js create-next-app template
- **2024-01-16**: Added markdown processing with unified and remark plugins
- **2024-01-17**: Integrated Three.js for STL 3D model viewing
- **2024-01-18**: Added Tachyons CSS framework for styling
- **2024-01-19**: Attempted to add Jest testing but no test files were created

## Known Issues
1. **No test infrastructure**: Despite README claiming Jest is configured, no test files exist and no test script is defined in package.json
2. **Incomplete documentation**: README Build section was cut off mid-sentence
3. **Factual errors**: MARISOL.md and README contain contradictory information about testing

## Notes
- **Architecture**: Pages router pattern with API routes in pages/api/
- **Markdown**: Uses unified with remark plugins for markdown processing
- **3D**: Three.js for STL file viewing in components/ThreeJSViewer
- **Styling**: Tachyons CSS framework with custom globals.css
- **Fonts**: Custom fonts (IBMPlexMono, FuturaPT) stored in /styles/fonts/
- **Scripts**: Only dev, build, start, lint are defined - no test script exists
