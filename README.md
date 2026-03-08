# 🎬 Movie App - Discover Your Next Favorite Film

A sleek, responsive, and modern React application that allows users to explore popular movies, search for their favorite titles, and keep track of a personalized "Favorites" list.

## 🚀 Features

- **Trending Movies**: Stay updated with the most popular films currently trending.
- **Dynamic Search**: Real-time search functionality to find specific movies by title.
- **Favorites System**: Add or remove movies from your personal favorites list (persisted across sessions).
- **Responsive Design**: optimized for both mobile and desktop viewing.
- **Sleek UI/UX**: Clean navigation and interactive movie cards with hover effects.

---

## 📂 Directory Structure

```text
Movie_Project/
├── public/                 # Static assets like icons and logos
├── src/
│   ├── assets/             # Images and SVG files
│   ├── components/         # Reusable UI components
│   │   ├── MovieCard.jsx   # Individual movie display component
│   │   └── NavBar.jsx      # Navigation bar component
│   ├── context/            # State management
│   │   └── MovieContext.jsx # Context for favorites management
│   ├── css/                # Component-specific styles
│   │   ├── App.css
│   │   ├── Favorites.css
│   │   ├── Home.css
│   │   ├── MovieCard.css
│   │   ├── Navbar.css
│   │   └── index.css
│   ├── pages/              # Main application views
│   │   ├── Favorites.jsx   # Saved movies page
│   │   └── Home.jsx        # Landing page with movie grid
│   ├── services/           # External API integration
│   │   └── api.js          # TMDB API calls logic
│   ├── App.jsx             # Main application component & routes
│   └── main.jsx            # Entry point for React
├── README.md               # Project documentation
├── package.json            # Dependencies and scripts
└── vite.config.js          # Vite configuration
```

---

## 🛠️ Technical Workflow

1.  **Data Fetching**: The `services/api.js` module interacts with the **TMDB API** to fetch movie data.
2.  **State Management**: React's **Context API** (`MovieContext.jsx`) manages the global state for the favorites list, allowing components to access and modify favorites without prop-drilling.
3.  **Routing**: `react-router-dom` is used to navigate between the "Home" and "Favorites" pages seamlessly.
4.  **Component Architecture**:
    - `Home`: Fetches and displays popular movies or search results.
    - `Favorites`: Displays a filtered list of movies marked as favorites by the user.
    - `MovieCard`: A reusable component that handles the display and "Favorite" toggle logic for each movie.

---

## ⚡ Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16.x or later recommended)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```bash
   cd Movie_Project
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

### Running the App

Start the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`.

---

## 🌐 API Reference

This project uses the [TMDB (The Movie Database) API](https://www.themoviedb.org/documentation/api). You can find the API implementation in `src/services/api.js`.

---

## ✨ Design Aesthetics

- **Dark Mode**: A premium dark-themed interface for a cinematic feel.
- **Glassmorphism**: Subtle translucency in the navigation bar.
- **Micro-animations**: Smooth transitions on card hovers and button clicks.

---

Created with ❤️ by the Movie App Team.
