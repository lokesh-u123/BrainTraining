# BrainTraining

**Train Your Brain. Unlock Your Potential.**

BrainTraining is an interactive cognitive training web application built with React and Vite. It brings together focused brain-training exercises designed to sharpen visual attention, cognitive control, touch-typing speed, and logical reasoning.

---

## Training Modules

### Playable Games (4)

1. **Schulte Table** (`src/games/SchulteTable.jsx`)
   - Scan a shuffled 5×5 grid and click numbers `1` through `25` in ascending order as fast as possible.
   - Tracks elapsed time and mistakes with instant visual feedback.

2. **Stroop Test** (`src/games/StroopTest.jsx`)
   - 60-second cognitive-control sprint where you select the **ink color** of a word while ignoring the color name written.
   - Tracks score, accuracy, current streak, and best streak.

3. **Blind Typing** (`src/games/BlindTyping.jsx`)
   - 60-second typing sprint to build keyboard muscle memory without peeking at keys.
   - Includes a toggleable **Blind Input** mode (`password`-masked input vs. visible text) along with live WPM, accuracy, and completed word count.

4. **Puzzle Solving** (`src/games/PuzzleSolving.jsx`)
   - 10-question randomized session spanning **Sequences**, **Analogies**, and **Odd One Out** challenges.
   - Includes on-demand hints, answer explanations, score, accuracy, and elapsed time.

### Coming Soon

- **Pseudocode Practice** — Interactive programming logic challenges.
- **Chess** — Strategic thinking and planning exercises.

---

## Tech Stack

- **Framework:** React 18 (`react`, `react-dom`)
- **Build Tool:** Vite 5 (`@vitejs/plugin-react`)
- **Styling:** Custom CSS with CSS variables / design tokens (`src/index.css`)

---

## Project Structure

```text
BrainTraining/
├── index.html
├── package.json
├── vite.config.js
├── public/
│   └── favicon.svg
└── src/
    ├── App.jsx
    ├── App.css
    ├── index.css
    ├── main.jsx
    ├── components/
    │   ├── Activities.jsx / .css
    │   ├── ActivityCard.jsx / .css
    │   ├── ComingSoonModal.jsx / .css
    │   ├── DailyOverview.jsx / .css
    │   ├── FeaturedChallenge.jsx / .css
    │   ├── Footer.jsx / .css
    │   ├── Hero.jsx / .css
    │   ├── Motivation.jsx / .css
    │   └── Navbar.jsx / .css
    └── games/
        ├── SchulteTable.jsx / .css
        ├── StroopTest.jsx / .css + stroopData.js
        ├── BlindTyping.jsx / .css + wordList.js
        └── PuzzleSolving.jsx / .css + puzzleData.js
```

---

## Getting Started

### Prerequisites

- Node.js (v18+ recommended) and npm

### Installation & Local Development

```bash
# 1. Clone the repository
git clone https://github.com/lokesh-u123/BrainTraining.git
cd BrainTraining

# 2. Install dependencies
npm install

# 3. Start the development server (runs at http://localhost:5173)
npm run dev
```

### Production Build

```bash
# Build optimized static files into dist/
npm run build

# Preview the production build locally
npm run preview
```

---

## Updating the Repository Later

After making new edits or adding new games locally:

```bash
git add .
git commit -m "Describe your changes"
git push
```
