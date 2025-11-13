import express from "express";
import {
  listStudents,
  getStudent,
  addStudent,
  editStudent,
  removeStudent
} from "../controllers/studentController.js";

const router = express.Router();

router.get("/", listStudents);
router.get("/:id", getStudent);
router.post("/", addStudent);
router.put("/:id", editStudent);
router.delete("/:id", removeStudent);

export default router;
