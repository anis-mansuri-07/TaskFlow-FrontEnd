# 🗂️ TaskFlow - React Frontend

This is the modern, responsive frontend for the [TaskFlow Spring Boot API](https://github.com/anis-mansuri-07/TaskFlow). It's a full-stack task management application built with a "classic standard" dark-mode UI, designed to be fast, interactive, and professional.

This project was built from scratch using React (Vite), TypeScript, and Tailwind CSS.

---

## 🚀 Features

- **Modern Dark Theme:** A professional, productivity-focused dark-mode UI.
- **Full CRUD Functionality:** Create, read, update, and delete both **Task Lists** and individual **Tasks**.
- **Modal-Driven UI:** All forms (Create/Update) and confirmations (Delete) are handled in stylish, non-disruptive modals.
- **Interactive Components:** Includes real-time progress bars, styled form validation, and custom confirmation dialogs.
- **Task Details:** Click any task to view its description, priority, and due date in a popup.
- **Responsive Design:** A clean, card-based layout that works on desktop and mobile.
- **Typed Codebase:** Fully built with TypeScript for better developer experience and code safety.

---

## 💻 Tech Stack

- **Framework:** React 18
- **Build Tool:** Vite
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **API Client:** Axios
- **Routing:** React Router DOM

---
### Frontend (taskflow-frontend)

```
taskflow-frontend/
┣ src/
┃ ┣ api/             → Axios API client setup
┃ ┣ components/      → Reusable React components (Modal, Button, Forms...)
┃ ┣ pages/           → Main page components (HomePage, TaskListDetailsPage)
┃ ┣ services/        → API service functions (taskService, taskListService)
┃ ┣ types/           → TypeScript type definitions
┃ ┣ App.tsx          → Main app router
┃ ┣ main.tsx         → React entry point
┃ ┗ index.css        → Tailwind CSS global styles
┣ tailwind.config.js → Tailwind configuration
┗ vite.config.ts     → Vite configuration (with proxy)
```
---

## ⚙️ Project Setup and Installation

To run this project, you need to have **both** the frontend (this project) and the [TaskFlow Backend](https://github.com/anis-mansuri-07/TaskFlow) running.

### 1. Backend Setup (Run this first!)

1.  Clone and run the Spring Boot API from [its repository](https://github.com/anis-mansuri-07/TaskFlow).
2.  Ensure the backend is running on `http://localhost:8080`.

### 2. Frontend Setup (This project)

1.  **Clone this repository:**

    ```bash
    git clone https://github.com/anis-mansuri-07/TaskFlow-FrontEnd.git
    cd taskflow-frontend
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

3.  **Run the development server:**

    ```bash
    npm run dev
    ```

4.  **Open the app:**
    Your browser should automatically open to **http://localhost:5173**.

---

## ❗ Important: Backend Connection

This frontend is configured with a proxy in the `vite.config.ts` file.

```js
// vite.config.ts
proxy: {
  '/api': {
    target: 'http://localhost:8080', // Proxy requests to the Spring Boot API
    changeOrigin: true,
  }
}
```

This means the **Spring Boot backend MUST be running on `http://localhost:8080`** for the frontend to successfully make API calls.
