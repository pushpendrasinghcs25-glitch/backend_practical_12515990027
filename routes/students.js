const express = require("express");
const router = express.Router();
let students = require("../data/students");


const findStudent = (id) => students.find(s => s.id === id);


router.get("/", (req, res) => {
  res.status(200).json(students);
});


router.get("/:id", (req, res) => {
  const id = parseInt(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({ message: "Invalid ID format" });
  }

  const student = findStudent(id);

  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  res.status(200).json(student);
});

 
router.post("/", (req, res) => {
  const { name, course, age } = req.body;

  if (!name || !course || !age) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const newStudent = {
    id: students.length ? students[students.length - 1].id + 1 : 1,
    name,
    course,
    age
  };

  students.push(newStudent);
  res.status(201).json(newStudent);
});


router.put("/:id", (req, res) => {
  const id = parseInt(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({ message: "Invalid ID format" });
  }

  const student = findStudent(id);

  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  const { name, course, age } = req.body;

  if (!name || !course || !age) {
    return res.status(400).json({ message: "All fields are required" });
  }

  student.name = name;
  student.course = course;
  student.age = age;

  res.status(200).json(student);
});


router.delete("/:id", (req, res) => {
  const id = parseInt(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({ message: "Invalid ID format" });
  }

  const index = students.findIndex(s => s.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Student not found" });
  }

  const deleted = students.splice(index, 1);

  res.status(200).json({
    message: "Student deleted",
    student: deleted[0]
  });
});

module.exports = router;