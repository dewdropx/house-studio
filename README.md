# House Studio

A responsive, multi-page music lesson website built with **HTML, Tailwind CSS 4, and Vanilla JavaScript**.

House Studio is a front-end web development project designed around a fictional music studio offering personalized lessons in guitar, piano, vocals, and drums. The project focuses on responsive design, modular JavaScript, dynamic rendering, and interactive user experiences.

## Features

### Website
- Five-page website: Home, Lessons, About, FAQ, and Contact.
- Responsive layouts for desktop and mobile devices.
- Consistent dark, gold, and cream visual theme.
- Mobile navigation menu with animated open and close transitions.
- Interactive hover effects for navigation links, buttons, and content cards.

### JavaScript Functionality
- Dynamically rendered lesson and pricing content.
- Live lesson search with highlighted matching text.
- Debounced search input to reduce unnecessary filtering operations.
- Interactive testimonial slider with previous/next controls and navigation indicators.
- Sliding transitions between testimonials.
- Scroll-triggered reveal animations using the Intersection Observer API.
- Lazy loading for selected images.
- Form interaction and validation.
- Modular JavaScript architecture using ES modules.

### User Experience
- Smooth scrolling.
- Animated content reveals.
- Responsive navigation.
- Interactive buttons and cards.
- Reduced-motion accessibility support.

## Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| Tailwind CSS 4 | Styling and responsive layouts |
| Vanilla JavaScript | Interactivity and dynamic rendering |
| Vite 8 | Development server and build tool |
| JSON | Structured website data |

## Project Structure

```text
house-studio/
│
├── index.html
├── lessons.html
├── about.html
├── faq.html
├── contact.html
│
├── main.js
├── models.js
├── style.css
├── vite.config.js
├── package.json
├── package-lock.json
├── .gitignore
│
├── JS/
│   ├── render/
│   │   ├── data.js
│   │   └── sections.js
│   │
│   ├── ui/
│   │   ├── backToTop.js
│   │   ├── forms.js
│   │   ├── menu.js
│   │   ├── search.js
│   │   ├── testimonialSlider.js
│   │   └── scrollReveal.js
│   │
│   └── utils/
│       ├── price.js
│       └── debounce.js
│
└── public/
    ├── data.json
    └── images/
```

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

1. Clone the repository:

```bash
git clone https://github.com/dewdropx/house-studio.git
```

2. Navigate into the project directory:

```bash
cd house-studio
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local URL provided by Vite in your browser.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the Vite development server |
| `npm run build` | Builds the project for production |
| `npm run preview` | Previews the production build locally |

## Architecture and Development Approach

The project uses a modular JavaScript structure to separate responsibilities:

- **Rendering:** Handles dynamic generation of website sections and content.
- **UI modules:** Manage individual interactive components such as navigation, forms, search, and testimonials.
- **Utilities:** Contain reusable helper functions.
- **Main entry point:** Imports and initializes the required modules.

The project uses JavaScript ES modules and named exports to keep functionality organized and reusable.
