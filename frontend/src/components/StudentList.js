import React, { useState, useEffect } from "react";
import axios from "axios";
import AddStudent from "./AddStudent";

const DEFAULT_STUDENTS = [
  { id: 1, name: "Alice Johnson", email: "alice@example.com", course: "Computer Science" },
  { id: 2, name: "Bob Smith", email: "bob@example.com", course: "Data Science" },
];

const StudentList = () => {
  const [students, setStudents] = useState(DEFAULT_STUDENTS);
  const [editingStudent, setEditingStudent] = useState(null);
  const [nextId, setNextId] = useState(3);

  const fetchStudents = () => {
    axios
      .get("/students")
      .then((res) => { if (res.data.length > 0) setStudents(res.data); })
      .catch(() => {}); // keep defaults if backend is unavailable
  };

  useEffect(() => { fetchStudents(); }, []);

  const handleDelete = (id) => {
    if (window.confirm("Delete this student?")) {
      axios.delete(`/students/${id}`)
        .then(fetchStudents)
        .catch(() => setStudents((prev) => prev.filter((s) => s.id !== id)));
    }
  };

  const handleUpdate = (updatedStudent) => {
    axios
      .put(`/students/${updatedStudent.id}`, updatedStudent)
      .then(() => { setEditingStudent(null); fetchStudents(); })
      .catch(() => {
        setStudents((prev) => prev.map((s) => s.id === updatedStudent.id ? updatedStudent : s));
        setEditingStudent(null);
      });
  };

  const handleAddLocal = (newStudent) => {
    setStudents((prev) => [...prev, { ...newStudent, id: nextId }]);
    setNextId((n) => n + 1);
  };

  return (
    <>
      <AddStudent
        fetchStudents={fetchStudents}
        editingStudent={editingStudent}
        handleUpdate={handleUpdate}
        handleAddLocal={handleAddLocal}
        onCancel={() => setEditingStudent(null)}
      />

      <div className="card">
        <h2>📋 Student Records</h2>
        {students.length === 0 ? (
          <p className="empty-msg">No students found. Add one above!</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Email</th>
                <th>Course</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s) => (
                <tr key={s.id}>
                  <td>{s.id}</td>
                  <td><strong>{s.name}</strong></td>
                  <td>{s.email}</td>
                  <td><span className="badge">{s.course}</span></td>
                  <td>
                    <button className="btn-edit" onClick={() => setEditingStudent(s)}>Edit</button>
                    <button className="btn-delete" onClick={() => handleDelete(s.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
};

export default StudentList;
