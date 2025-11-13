import { openDB } from "../settings/database.js";

export async function getAllStudents() {
  const db = await openDB();
  return db.all("SELECT * FROM students");
}

export async function getStudentById(id) {
  const db = await openDB();
  return db.get("SELECT * FROM students WHERE id = ?", [id]);
}

export async function createStudent({ name, email, classroom }) {
  const db = await openDB();
  const result = await db.run(
    "INSERT INTO students (name, email, classroom) VALUES (?, ?, ?)",
    [name, email, classroom]
  );
  return { id: result.lastID };
}

export async function updateStudent(id, { name, email, classroom }) {
  const db = await openDB();
  await db.run(
    "UPDATE students SET name = ?, email = ?, classroom = ? WHERE id = ?",
    [name, email, classroom, id]
  );
}

export async function deleteStudent(id) {
  const db = await openDB();
  await db.run("DELETE FROM students WHERE id = ?", [id]);
}
