import { useEffect, useState } from "react";
import api from "../api/api.js";
import StudentForm from "../components/StudentForm.jsx";

export default function Students() {
  const [students, setStudents] = useState([]);
  const [editing, setEditing] = useState(null);

  async function loadStudents() {
    const res = await api.get("/students");
    setStudents(res.data);
  }

  async function handleDelete(id) {
    await api.delete(`/students/${id}`);
    loadStudents();
  }

  useEffect(() => {
    loadStudents();
  }, []);

  return (
    <div className="container">
      <h1>Students</h1>
      <StudentForm
        refresh={loadStudents}
        editing={editing}
        setEditing={setEditing}
      />
      <table>
        <thead>
          <tr>
            <th>Name</th><th>Email</th><th>Classroom</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map(s => (
            <tr key={s.id}>
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td>{s.classroom}</td>
              <td>
                <button onClick={() => setEditing(s)}>✏️ Edit</button>
                <button onClick={() => handleDelete(s.id)}>🗑️ Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
