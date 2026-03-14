import React, { useState, useEffect } from "react";
import axios from "axios";

const AddStudent = ({ fetchStudents, editingStudent, handleUpdate, handleAddLocal, onCancel }) => {
  const [student, setStudent] = useState({ name: "", email: "", course: "" });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (editingStudent) setStudent(editingStudent);
    else setStudent({ name: "", email: "", course: "" });
  }, [editingStudent]);

  const handleChange = (e) =>
    setStudent({ ...student, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingStudent) {
      handleUpdate(student);
    } else {
      setLoading(true);
      axios
        .post("/students", student)
        .then(() => {
          setStudent({ name: "", email: "", course: "" });
          fetchStudents();
        })
        .catch(() => {
          handleAddLocal(student);
          setStudent({ name: "", email: "", course: "" });
        })
        .finally(() => setLoading(false));
    }
  };

  return (
    <div className="card">
      <h2>{editingStudent ? "✏️ Edit Student" : "➕ Add Student"}</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <input
            type="text"
            name="name"
            value={student.name}
            onChange={handleChange}
            placeholder="Full Name"
            required
          />
          <input
            type="email"
            name="email"
            value={student.email}
            onChange={handleChange}
            placeholder="Email Address"
            required
          />
          <input
            type="text"
            name="course"
            value={student.course}
            onChange={handleChange}
            placeholder="Course"
            required
          />
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? "Adding..." : (editingStudent ? "Update" : "Add") + " Student"}
          </button>
          {editingStudent && (
            <button type="button" className="btn btn-cancel" onClick={onCancel}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default AddStudent;
