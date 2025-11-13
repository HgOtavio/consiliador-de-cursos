import { useEffect, useState } from "react";
import api from "../api/api.js";

export default function StudentForm({ refresh, editing, setEditing }) {
  const [form, setForm] = useState({ name: "", email: "", classroom: "1A" });

  useEffect(() => {
    if (editing) setForm(editing);
  }, [editing]);

  async function handleSubmit(e) {
    e.preventDefault();
    if (editing) {
      await api.put(`/students/${editing.id}`, form);
      setEditing(null);
    } else {
      await api.post("/students", form);
    }
    setForm({ name: "", email: "", classroom: "1A" });
    refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="form">
      <input
        placeholder="Name"
        value={form.name}
        onChange={e => setForm({ ...form, name: e.target.value })}
      />
      <input
        placeholder="Email"
        value={form.email}
        onChange={e => setForm({ ...form, email: e.target.value })}
      />
      <select
        value={form.classroom}
        onChange={e => setForm({ ...form, classroom: e.target.value })}
      >
        <option>1A</option><option>1B</option>
        <option>2A</option><option>2B</option>
        <option>3A</option><option>3B</option>
      </select>
      <button type="submit">{editing ? "Update" : "Add"}</button>
      {editing && <button onClick={() => setEditing(null)}>Cancel</button>}
    </form>
  );
}
