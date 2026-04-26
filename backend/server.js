const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const Student = require("./models/Student");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URL)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.get("/", (req,res)=>{
    res.send("Backend Running");
});

// Add student
app.post("/students", async (req,res)=>{
    const student = new Student(req.body);
    await student.save();
    res.json(student);
});

// Get all students
app.get("/students", async (req,res)=>{
    const students = await Student.find();
    res.json(students);
});

// Delete student
app.delete("/students/:id", async (req,res)=>{
    await Student.findByIdAndDelete(req.params.id);
    res.json({message:"Deleted"});
});

app.listen(5000, ()=>{
    console.log("Server running on port 5000");
});