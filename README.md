# Mission 0 - George GwJ

This project is a React-based web application that serves as a promotional and informational platform for a variety of masterclasses, bootcamps, and technical sprints (the "Mission Ready School"). It features a highly interactive and visually rich user interface with advanced CSS techniques, global state management, and a dynamic layout.

## Key Features

### 1. Nodes (ManaNode)
The content is organized into interactive "ManaNode" cards displayed in a responsive Bento Box grid. Each node presents summary information (tag, title, summary, date, location) and features an expandable drawer. When clicked, the drawer unclamps to reveal extended narrative details and a "chromatic marketing funnel"—an inline lead capture form for users to register their email or phone number. The application state ensures only one node is expanded at a time to maintain a clean layout.

### 2. Hero Carousel
At the top of the application sits a highly dynamic `HeroCarousel`. This component cycles through various thematic "nodes" (combinations of images and quotes). It is optimized for performance using an `IntersectionObserver` to pause the carousel when it's out of the viewport, and a custom scroll engine to pause animations during user scrolling. It also features a "HUD Overlay" telemetry interface and a functional search core bridge.

### 3. Light and Dark Mode
The application features a robust global theming engine. Using a `theme` state toggled in the navigation bar, it updates the `data-theme` attribute on the root HTML element. The CSS (`App.css`) uses CSS variables (custom properties) to instantly swap background colors, text colors, and neon accent colors. It even switches the ambient background glow meshes from a teal/blue scheme (dark mode) to a vibrant purple/pink scheme (light mode).

### 4. Mobile Emulator
A unique feature of this project is the built-in "Mobile Emulator" view. Toggled via the navigation bar, this state applies a `.forced-mobile-view` class to the main `ocean-container`. This visually restricts the application to a mobile phone viewport size (428px by 860px), complete with a thick, glowing bezel border and customized scrollbars, allowing desktop users to preview the mobile experience seamlessly.

### 5. Advanced CSS
The project utilizes Vanilla CSS with a strong emphasis on modern, premium design aesthetics:
*   **CSS Variables:** Extensive use of CSS variables for theming and global consistency.
*   **Ambient Glows:** Complex `radial-gradient` meshes are used to create soft, glowing background effects that change based on the active theme.
*   **Bento Grid:** The main content area uses a responsive CSS Grid (`bento-grid-container`) that smoothly transitions from 3 columns on desktop to 1 column on mobile.
*   **Custom Scrollbars:** Styled webkit scrollbars that match the theme's neon gradients.
*   **Glassmorphism & Shadows:** Usage of intricate `box-shadow` and text shadows to create glowing, futuristic elements.

## Setup Instructions
To run this project locally:
1. Make sure you have Node.js installed.
2. Run `npm install` to install dependencies.
3. Run `npm run dev` to start the development server.
