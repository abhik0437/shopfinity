# Shopfinity

Shopfinity is a modern, full-stack e-commerce web application built with React, Redux, and Firebase. It provides a seamless shopping experience with real-time data, authentication, and a modular, scalable architecture.

## Features
- User authentication (register, login, persistent sessions) via Firebase Auth
- Real-time product, cart, and order management using Firestore
- Modular product catalog with filtering, grid/list views, and detailed product pages
- Shopping cart and order placement functionality
- Responsive design with reusable React components and CSS modules
- State management with Redux for consistent user experience

## Tech Stack
- React
- Redux
- Firebase (Auth & Firestore)
- CSS Modules

## Getting Started
1. **Clone the repository:**
   ```sh
   git clone https://github.com/abhik0437/shopfinity.git
   cd shopfinity
   ```
2. **Install dependencies:**
   ```sh
   npm install
   ```
3. **Configure Firebase:**
   - Update `src/config/firebase.js` with your Firebase project credentials if needed.
4. **Run the app:**
   ```sh
   npm start
   ```
5. **Open in browser:**
   - Visit `http://localhost:3000`

## Folder Structure
- `src/components/` — UI components (Navbar, Product, Cart, etc.)
- `src/pages/` — Page-level components (Home, Cart, Login, etc.)
- `src/redux/` — Redux store and reducers
- `src/config/` — Firebase configuration
- `src/utils/` — Utility functions and static data

## Screenshots


## License
This project is licensed under the MIT License.
