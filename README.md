# Aether — Modern Editorial & Blogging Platform

Aether is a premium, lightweight, and fully responsive blogging application built with **ReactJS** (Vite-scaffolded) and styled entirely using **Vanilla CSS** custom properties. It offers a sleek editorial design, interactive reading metrics, and dark/light system state persistence.

---

## ✨ Features

- **🎨 Premium Visual Aesthetics**: Crafted with a glassmorphic system using CSS backdrops, smooth gradient borders, and typography using `Plus Jakarta Sans` (UI) and `Playfair Display` (editorial headings).
- **🌓 Adaptive Theme Modes**: Instant transition between Dark Mode and Light Mode, with user preferences stored automatically in `localStorage`.
- **📱 Fully Responsive**: Designed from the ground up for dynamic layouts adapting flawlessly across mobile, tablet, and widescreen desktop displays.
- **🔍 Real-Time Article Searching & Filtration**: Live search functionality targeting titles, summaries, and categories, combined with custom horizontal category filter pills.
- **📖 Immersive Reading View**: Features a fixed viewport reading progress indicator, sliding layout, floating social share handles (X/Twitter, LinkedIn, Copy URL), and recommendation cards.
- **💬 Reusable Conversation Feed**: Interactive comments thread enabling readers to leave replies, complete with dynamic Unsplash avatar placement.
- **✍️ Interactive Story Composer**: Two-panel creation interface featuring predefined Unsplash images, validation, and a **Real-Time Live Preview** editor pane.
- **✉️ Clean Newsletter Integrations & Contact Panel**: Includes a validation-enabled newsletter signup form and custom about team grids.

---

## 🛠️ Project Structure

```text
react-blog-app/
├── index.html            # Entry HTML & Google Fonts Imports
├── src/
│   ├── main.jsx          # React Application Root
│   ├── App.jsx           # Core Routing & State Controller
│   ├── index.css         # Global Stylesheet & CSS Variables
│   ├── components/       # Shared UI Components
│   │   ├── Header.jsx    # Responsive Navigation & Theme Toggle
│   │   ├── Footer.jsx    # Newsletter Form & Social Links
│   │   ├── BlogCard.jsx  # Article Card Render
│   │   └── CommentSection.jsx # Discuss Thread Form
│   ├── views/            # Main Page Layout Views
│   │   ├── HomeView.jsx  # Hero Article, Search Filters & Post Grid
│   │   ├── PostDetailView.jsx # Reading Progress, Share Sidebar & Related Posts
│   │   ├── CreatePostView.jsx # Story Draft Form & Live Preview Tab
│   │   └── AboutView.jsx # About Us Card & Contact form
│   └── data/
│       └── mockPosts.js  # Prepopulated Mock Articles Dataset
└── package.json          # Dependency Manifest
```

---

## 🚀 Getting Started

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. Clone or download this project to your local drive.
2. Open a terminal inside the project directory:
   ```bash
   npm install
   ```
3. Start the Vite local development server:
   ```bash
   npm run dev
   ```
4. Open the development server URL (usually `http://localhost:5173`) in your web browser.

### Build for Production

To compile and optimize the assets for production deployment, run:
```bash
npm run build
```
This generates a highly optimized static bundle inside the `/dist` folder.
