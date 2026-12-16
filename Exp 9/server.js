const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json()); // Middleware to parse JSON request bodies

// 1. Connect to local MongoDB (uses your existing StudentDB database)
mongoose
  .connect("mongodb://127.0.0.1:27017/StudentDB")
  .then(() => console.log("Connected to MongoDB (StudentDB)"))
  .catch((err) => console.error("MongoDB connection error:", err));

// 2. Define Schema & Model (maps to the 'students' collection)
const studentSchema = new mongoose.Schema(
  {
    rollNo: Number,
    name: { type: String, required: true },
    age: Number,
    course: String,
  },
  { versionKey: false }
);

const Student = mongoose.model("Student", studentSchema, "students");

// 3. POST /students – Add a new student
app.post("/students", async (req, res) => {
  try {
    const newStudent = new Student(req.body);
    const savedStudent = await newStudent.save();
    res.status(201).json(savedStudent);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// 4. GET /students – Retrieve all students
app.get("/students", async (req, res) => {
  try {
    const students = await Student.find();
    res.status(200).json(students);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 5. PUT /students/:id – Update a student by ID
app.put("/students/:id", async (req, res) => {
  try {
    const updatedStudent = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updatedStudent) {
      return res.status(404).json({ message: "Student not found" });
    }
    res.status(200).json(updatedStudent);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// 6. DELETE /students/:id – Delete a student
app.delete("/students/:id", async (req, res) => {
  try {
    const deletedStudent = await Student.findByIdAndDelete(req.params.id);
    if (!deletedStudent) {
      return res.status(404).json({ message: "Student not found" });
    }
    res.status(200).json({ message: "Student deleted successfully", deletedStudent });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// 7. Start the server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});