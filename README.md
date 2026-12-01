# Kigali Events Board

**Discover. Connect. Participate.**

A modern, responsive event discovery platform designed to help people explore upcoming events, discover opportunities, and connect with communities across Kigali, Rwanda.

## About the Project

Kigali Events Board is a React-based web application that brings different events happening around Kigali into one organized platform.

Instead of searching through multiple sources to find activities and opportunities, users can explore events in one place, search by keywords, filter by category, check availability, and save events they are interested in.

The project demonstrates practical React development concepts, including component-based architecture, state management, conditional rendering, list rendering, and array methods.

## Features

- **Event Discovery:** Browse upcoming events happening across Kigali.
- **Search Functionality:** Search events by title, category, or location.
- **Category Filtering:** Filter events by Technology, Career, Design, and Community.
- **Event Sorting:** Organize events by date or price.
- **Availability Filtering:** Display events that still have available seats.
- **Save Events:** Save interesting events and view saved events separately.
- **Event Information:** View event descriptions, dates, locations, prices, and available seats.
- **Conditional Rendering:** Display loading, error, and empty states.
- **Responsive Design:** Enjoy a clean interface across different screen sizes.

## Technologies Used

| Technology | Purpose |
|---|---|
| React | Building reusable UI components |
| JavaScript | Application logic and interactivity |
| Tailwind CSS | Responsive styling and design |
| Vite | Development server and build tool |
| Git & GitHub | Version control and project hosting |

## Project Structure

```text
kigali-events-board/
├── public/
├── src/
│   ├── components/
│   │   ├── EventCard.jsx
│   │   ├── EventFilters.jsx
│   │   ├── EventList.jsx
│   │   ├── EventStates.jsx
│   │   ├── EventStats.jsx
│   │   └── Header.jsx
│   ├── data/
│   │   └── events.js
│   ├── hooks/
│   │   └── useEvents.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Getting Started

Follow these steps to run the project locally.

### 1. Clone the repository

```bash
git clone https://github.com/rithairagena13-spec/kigali-event-board.git
```

### 2. Navigate into the project folder

```bash
cd kigali-event-board
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal to view the application.

## Learning Objectives

This project was developed to practice and demonstrate:

- React functional components.
- Props and component reusability.
- React `useState` Hook.
- Custom Hooks.
- JavaScript array methods such as `map()`, `filter()`, and `sort()`.
- Conditional rendering patterns.
- Controlled form inputs.
- Event handling.
- Rendering lists with unique keys.
- Search, filtering, and sorting logic.
- Tailwind CSS styling.

## Current Project Status

The application currently uses sample event data stored locally in the project. It is a frontend learning project and does not yet include a backend API or database.

## Future Improvements

- Integrate a backend API for dynamic event management.
- Add user authentication and personalized accounts.
- Allow event organizers to create and manage events.
- Add event registration functionality.
- Store saved events persistently.
- Introduce pagination and more advanced filtering.

## Author

**Ritha Iragena**

SheCanCODE – React Learning Project

## Acknowledgements

Developed as part of the SheCanCODE learning journey, with a focus on building practical, interactive, and user-friendly web applications.

---

**Kigali Events Board — Discover what's happening in Kigali.**