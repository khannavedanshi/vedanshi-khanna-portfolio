# Vedanshi Khanna — Portfolio Website

Two portfolio experiences are included in this project:

- **Main Portfolio (`/`)**: Dark editorial portfolio with interactive 3D animated avatar moods, education/credentials, featured & practice projects, and technical toolkit.
- **Vedanshi Labs (`/v2`)**: Architectural grid layout with 3D perspective canvas, live coordinate HUD, bento project showcase, and slide-over drawers.

## How to Run & Edit Locally

1. Install **Node.js** (v18+ recommended) if not already installed.
2. Open a terminal inside this folder and install dependencies (one-time):
   ```bash
   npm install
   ```
3. Start the local preview server:
   ```bash
   npm run dev
   ```
4. Open in your browser:
   - Main website: `http://localhost:5173/`
   - Labs layout: `http://localhost:5173/v2`

## Project Structure

- `src/pages/PortfolioHome.jsx` & `src/styles/main.css` — Main website (`/`)
- `src/pages/VedanshiLabs.jsx` & `src/styles/labs.css` — Labs layout (`/v2`)
- `public/custom/` — Custom 3D animated videos (`hi.mp4`, `dance.mp4`, `coffee.mp4`, `code.mp4`, `work.mp4`, `work-green.mp4`, `projects.mp4`) and poster images (`*.jpg`)
- `public/about/` — Side quest visuals (`dj.webp`, `run.webp`) used in Vedanshi Labs
