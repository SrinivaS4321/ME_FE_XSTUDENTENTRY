
import React, { useState } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [grade, setGrade] = useState("");
  const [students, setStudents] = useState([]);

  // Clear all form fields
  const handleClear = () => {
    setName("");
    setAge("");
    setGrade("");
  };

  // Add student
  const handleSubmit = (event) => {
    event.preventDefault();

    if (!name.trim() || !age || !grade) {
      return;
    }

    const newStudent = {
      id: Date.now(),
      name: name.trim(),
      age: age,
      grade: grade,
    };

    setStudents((prevStudents) => [...prevStudents, newStudent]);

    handleClear();
  };

  // Remove student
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

            {/* Name Field */}
            <div className="form-group">
              <label htmlFor="name">Name</label>

              <input
                type="text"
                id="name"
                name="name"
                placeholder="e.g. MS Dhoni"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
              />
            </div>

            {/* Age Field */}
            <div className="form-group">
              <label htmlFor="age">Age</label>

              <input
                type="number"
                id="age"
                name="age"
                placeholder="e.g. 14"
                value={age}
                onChange={(event) => setAge(event.target.value)}
                min="1"
                required
              />
            </div>

            {/* Grade Field */}
            <div className="form-group">
              <label htmlFor="grade">Grade</label>

              <select
                id="grade"
                name="grade"
                value={grade}
                onChange={(event) => setGrade(event.target.value)}
                required
              >
                <option value="">Select grade</option>
                <option value="1">Class 1</option>
                <option value="2">Class 2</option>
                <option value="3">Class 3</option>
                <option value="4">Class 4</option>
                <option value="5">Class 5</option>
                <option value="6">Class 6</option>
                <option value="7">Class 7</option>
                <option value="8">Class 8</option>
                <option value="9">Class 9</option>
                <option value="10">Class 10</option>
              </select>
            </div>

          </div>

          {/* Buttons */}
          <div className="button-group">

            <button type="submit" className="add-btn">
              Add Student
            </button>

            <button
              type="button"
              className="clear-btn"
              onClick={handleClear}
            >
              Clear
            </button>

          </div>

        </form>

        {/* Student List */}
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

                    <td>Class {student.grade}</td>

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
