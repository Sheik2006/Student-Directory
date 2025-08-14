import { useState } from "react";
import StudentCard from "./StudentCard";
import "./index.css"; // Import global styles

function App() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");

  const addStudent = () => {
    if (name && course) {
      setStudents([...students, { name, course }]);
      setName("");
      setCourse("");
    } else {
      alert("Please enter both name and course");
    }
  };

  const deleteStudent = (index) => {
    setStudents(students.filter((_, i) => i !== index));
  };

  return (
    <div style={styles.container}>
      <h1>Student Directory</h1>
      <div style={styles.inputContainer}>
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={styles.input}
        />
        <input
          type="text"
          placeholder="Enter Course"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          style={styles.input}
        />
        <button style={styles.addBtn} onClick={addStudent}>Add</button>
      </div>

      <div style={styles.cardsContainer}>
        {students.map((student, index) => (
          <StudentCard
            key={index}
            name={student.name}
            course={student.course}
            onDelete={() => deleteStudent(index)}
          />
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    background: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "2px 2px 12px rgba(0,0,0,0.2)",
    textAlign: "center",
    width: "400px",
    minHeight: "300px",
  },
  inputContainer: {
    marginBottom: "20px"
  },
  input: {
    padding: "8px",
    marginBottom: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    width: "100%"
  },
  addBtn: {
    padding: "8px 12px",
    background: "#4CAF50",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    width: "100%"
  },
  cardsContainer: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center"
  }
};

export default App;
