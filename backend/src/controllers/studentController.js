import {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent
} from "../models/studentModel.js";

export async function listStudents(req, res) {
  const students = await getAllStudents();
  res.json(students);
}

export async function getStudent(req, res) {
  const student = await getStudentById(req.params.id);
  if (!student) return res.status(404).json({ error: "Student not found" });
  res.json(student);
}

export async function addStudent(req, res) {
  const newStudent = await createStudent(req.body);
  res.status(201).json(newStudent);
}

export async function editStudent(req, res) {
  await updateStudent(req.params.id, req.body);
  res.json({ success: true });
}

export async function removeStudent(req, res) {
  await deleteStudent(req.params.id);
  res.json({ success: true });
}
