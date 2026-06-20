# TaskFlow SaaS Landing Page

A complete, responsive, and performance-optimized landing page for **TaskFlow** — a modern task management SaaS startup. Built using semantic HTML5, pure CSS3 (flexbox, grids, variables), and vanilla ES6 JavaScript.

## 🚀 Features

- **Hero Dashboard Showcase**: An interactive CSS-animated dashboard mockup in the hero section displaying completions, team statuses, and task flows.
- **Glassmorphic Grid Features**: A responsive 3-column (desktop), 2-column (tablet), and 1-column (mobile) feature section containing 6 hover-interactive benefit cards.
- **Custom Pricing Matrix**: Visual price cards highlighting the recommended **Professional** tier with "Most Popular" badges and clean CTA states.
- **Dynamic Blogs (API Integration)**: Leverages `fetch` to load the first 6 articles from the JSONPlaceholder API. Includes an automated CSS loading spinner, fallback network error message banners, and a live retry action button.
- **A11y & Contrast Accessibility**: Strict semantic structures, ARIA tags (`aria-expanded`, `aria-live`, `aria-required`), and full keyboard navigation.
- **Persisted Dark Mode Theme**: Instantly toggles between light and dark modes, checks OS-level color scheme preferences, and saves settings natively to `localStorage` to avoid flash-of-unstyled-themes on reload.
- **Form Validator Engine**: Dynamic client-side checker for Name, Email format (regex), and Message. Includes inline warnings, A11y keyboard focus guides, and simulated async submit overlays.
- **Scrollspy Navigation**: Automatically highlights active header nav links corresponding to the current section scroll height.
- **Scroll Reveal Animations**: Light weight Intersection Observer system triggers fluid fade and lift effects as sections slide into viewport.

---

## 🛠️ Technologies Used

- **HTML5**: Semantic document layouts, custom embedded inline SVGs.
- **CSS3 (Custom CSS)**: CSS custom variables, Flexbox alignments, CSS Grid layouts, media query breakpoints, background glow blurs, keyframe hover effects.
- **JavaScript (ES6)**: Vanilla DOM event mapping, async/await fetch modules, Intersection Observers, localStorage integration.

---

## 📂 Folder Structure

```text
frontend-task/
├── index.html          # Core HTML file containing semantic layouts and inline SVGs
├── css/
│   ├── style.css       # Core typography, color vars, animations, sections and cards
│   └── responsive.css  # Breakpoint queries for tablet (1024px) and mobile (<768px)
├── js/
│   └── app.js          # Client-side interactive engine (toggles, fetch, validations)
├── images/             # Local images directory
├── README.md           # Documentation guide
└── .gitignore          # Git exclusion file
```

---

## 💻 Installation & Local Execution

No compilations or dependencies are required. You can launch TaskFlow instantly.

### Prerequisites
A modern browser (Chrome, Firefox, Safari, Edge, etc.).

### Launch Steps
1. Clone or download the repository files:
   ```bash
   git clone <repository-url>
   ```
2. Navigate to the folder:
   ```bash
   cd frontend-task
   ```
3. Open `index.html` in your browser. Alternatively, serve it locally using a light server extension (e.g., Live Server in VS Code, or Python):
   ```bash
   python -m http.server 8000
   ```
   Open `http://localhost:8000` in your web browser.

---

## 📝 Recommended Git Commit History

The project was developed following these incremental stages:

1. **`feat: initial layout setup`** - Structured basic index.html boilerplate and directory paths.
2. **`feat: responsive navbar completed`** - Created mobile hamburger drawer, desktop navigation, and logo.
3. **`feat: feature section added`** - Programmed 6 responsive CSS Grid feature cards with hover effects.
4. **`feat: pricing section added`** - Designed 3 plan options highlighting the Professional tier.
5. **`feat: contact form validation implemented`** - Coded real-time email check, validation overlays, and submit alerts.
6. **`feat: dark mode functionality added`** - Handled theme states with localStorage and CSS custom properties.
7. **`feat: API integration completed`** - Hooked blog posts fetcher with loading animations and network retry.
8. **`refactor: final optimization and cleanup`** - Performed markup accessibility audit, refactored responsive alignments.
