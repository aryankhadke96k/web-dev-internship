# My React Blog

A sleek, responsive, portfolio-ready React blog application built for the Web Dev Internship Capstone Project. 
This application fetches dummy blog posts and user data from the [JSONPlaceholder API](https://jsonplaceholder.typicode.com/) to simulate a real-world blog platform.

## Features
- **Dependent Fetching**: Seamlessly fetches author information based on post IDs.
- **Search & Filtering**: Search through titles and content, or filter by specific authors.
- **Debounced Input**: Uses a custom `useDebounce` hook to optimize search performance.
- **Premium Glassmorphic UI**: Beautiful, modern UI design using CSS variables and glassmorphism.
- **Polished States**: Includes shimmering skeleton loaders, empty states, and resilient error states with a retry mechanism.
- **Fully Responsive**: Adapts gracefully to all mobile devices.

## Running Locally

1. Make sure you have Node.js installed.
2. Clone the repository and run:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
4. Open the application in your browser at `http://localhost:5173`.
