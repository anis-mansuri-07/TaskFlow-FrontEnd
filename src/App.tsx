// src/App.tsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import TaskListDetailsPage from "./pages/TaskListDetailsPage";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />

        <Route path="/task-list/:id" element={<TaskListDetailsPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
