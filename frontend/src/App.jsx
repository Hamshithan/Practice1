import { useState, useEffect } from "react";
import axios from "axios";

function App() {

  const [name,setName] = useState("");
  const [age,setAge] = useState("");
  const [course,setCourse] = useState("");
  const [students,setStudents] = useState([]);

  const loadStudents = ()=>{
    axios.get("http://localhost:5000/students")
    .then(res => setStudents(res.data));
  }

  useEffect(()=>{
    loadStudents();
  },[])

  const addStudent = ()=>{
    axios.post("http://localhost:5000/students",{
      name,age,course
    }).then(()=>{
      loadStudents();
    })
  }

  const deleteStudent = (id)=>{
    axios.delete(`http://localhost:5000/students/${id}`)
    .then(()=>{
      loadStudents();
    })
  }

  return (
    <>
      <h1>Student Management</h1>

      <input placeholder="Name" onChange={(e)=>setName(e.target.value)} />
      <input placeholder="Age" onChange={(e)=>setAge(e.target.value)} />
      <input placeholder="Course" onChange={(e)=>setCourse(e.target.value)} />

      <button onClick={addStudent}>Add Student</button>

      {students.map((s)=>(
        <div key={s._id}>
          <h3>{s.name}</h3>
          <p>{s.age} - {s.course}</p>
          <button onClick={()=>deleteStudent(s._id)}>Delete</button>
        </div>
      ))}
    </>
  )
}

export default App