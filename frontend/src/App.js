import React from "react";
import StudentList from "./components/StudentList";
import "./App.css";

function App() {
  return (
    <>
      <header className="app-header">
        <h1>🎓 Student Management</h1>
      </header>
      <div className="container">
        <StudentList />
      </div>
    </>
  );
}

export default App;
