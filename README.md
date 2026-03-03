# Admin User Management Dashboard

A modern, responsive Administrative Dashboard built using **React 19**, **TypeScript**, **Vite**, and **Material-UI (MUI v6)**. This project includes user management features with viewing, adding, editing, and deleting user data, integrated with a mock dummy API (`JSONPlaceholder`).

## Features

- **Authentication System:** Dummy login authentication with context (`dummy-token`) and protected routing.
- **Modern UI/UX:** Responsive layouts and high-quality UI built entirely using Material UI components and icons.
- **Attractive Login Screen:** Glassmorphism overlay with a 4K neon abstract background.
- **User Dashboard:** 
  - List all users dynamically fetched from `jsonplaceholder`.
  - Delete functionality with real-time UI updates and confirmation toasts.
  - Quick action buttons (View, Edit, Delete).
- **User Details View:** View comprehensive data about a specific user in an elegantly styled card.
- **Create/Edit Form:** Form validation integrated natively using controlled states and regex validaton for fields such as email.
- **Logout Action:** Interactive dialog modal for logging out securely.

## Tech Stack

- **Framework:** React 19 (via Vite)
- **Language:** TypeScript
- **Styling UI Component Library:** Material-UI (MUI) `@mui/material`, `@mui/icons-material`, `@emotion`
- **Routing:** `react-router-dom`
- **HTTP Client:** `axios`
- **State/Notifications:** `react-hot-toast`
- **Authentication Strategy:** `js-cookie` and React Context.

## Prerequisite

Make sure you have Node.js and NPM installed on your machine.
- Node.js (v18.0.0 or higher recommended)
- npm (v9 or higher)

## Installation Steps

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/admin-panel.git
   cd admin-panel
   ```

2. **Install the dependencies:**
   ```bash
   npm install
   ```
   *(Running `npm install` gracefully resolves all required dependencies specified in `package.json`)*

## How to Run the Project

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   The application will usually run on `http://localhost:5173/` unless the port is otherwise taken.

4. **Production Build (Optional):**
   ```bash
   npm run build
   npm run preview
   ```

## Assumptions Made

1. **Authentication:** Since there is no actual backend authentication server, the `Login` process simply validates form existence (e.g. minimum character length on passwords, valid email regex) and creates a mock dummy session token (`dummy-token-xxxx`) which is stored carefully in browser `cookies`.
2. **Data Persistence:** The API endpoints used (`https://jsonplaceholder.typicode.com/users`) are dummy APIs. Creating, editing, or deleting a user will successfully return 200 HTTP codes, and the UI reacts immediately accordingly via state manipulation; however, upon a hard refresh, the initial `JSONPlaceholder` data set will reload.
3. **MUI Grid Migration:** The codebase actively adheres to latest Material-UI (v6/v7 compatible grid mechanisms) replacing legacy `xs`/`item` properties with generic `size` constructs to adhere to best TypeScript compiler standards.
4. **Icons:** Relying solely on `@mui/icons-material` for all svg vectors rather than any external or arbitrary library.
