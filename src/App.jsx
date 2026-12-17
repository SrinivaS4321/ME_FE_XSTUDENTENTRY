
import React, { useState } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [grade, setGrade] = useState("");
  const [students, setStudents] = useState([]);

  const clearForm = () => {
    setName("");
    setAge("");
    setGrade("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!name.trim() || !age || !grade) {
      return;
    }

    const student = {
      id: Date.now(),
      name: name.trim(),
      age: age,
      grade: grade,
    };

    setStudents((prevStudents) => [...prevStudents, student]);
    clearForm();
  };

  const handleRemove = (id) => {
    setStudents((prevStudents) =>
      prevStudents.filter((student) => student.id !== id)
    );
  };

  return (
    <div className="page-container">
      <div className="student-form-container">
        <h2>Student Entry Form</h2>

        <p className="subtitle">
          Add students and review the list below.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="form-fields">
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="e.g. MS Dhoni"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="age">Age</label>
              <input
                type="number"
                id="age"
                name="age"
                placeholder="e.g. 14"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                min="1"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="grade">Grade</label>
              <select
                id="grade"
                name="grade"
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
                required
              >
                <option value="">Select grade</option>
                {Array.from({ length: 10 }, (_, index) => (
                  <option key={index + 1} value={`Class ${index + 1}`}>
                    Class {index + 1}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="button-group">
            <button type="submit" className="add-btn">
              Add Student
            </button>

            <button
              type="button"
              className="clear-btn"
              onClick={clearForm}
            >
              Clear
            </button>
          </div>
        </form>

        <div className="student-list">
          {students.length === 0 ? (
            <p className="empty-message">
              No students added yet.
            </p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Age</th>
                  <th>Grade</th>
                  <th></th>
                </tr>
              </thead>

              <tbody>
                {students.map((student) => (
                  <tr key={student.id}>
                    <td>{student.name}</td>
                    <td>{student.age}</td>
                    <td>{student.grade}</td>
                    <td>
                      <button
                        type="button"
                        className="remove-btn"
                        onClick={() => handleRemove(student.id)}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
