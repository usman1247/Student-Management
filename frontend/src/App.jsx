import {useState,useEffect} from "react";
import StudentForm from "./components/StudentForm";
import StudentCard from "./components/StudentCard";
import "./App.css";


const API_URL = "https://student-management-production-9d63e429.up.railway.app/api/students";


function App(){


const [students,setStudents]=useState([]);

const [editingStudent,setEditingStudent]=useState(null);



const fetchStudents=async()=>{

const res=await fetch(API_URL);

const data=await res.json();

setStudents(data);

};



useEffect(()=>{

fetchStudents();

},[]);



const addStudent=async(student)=>{


const res=await fetch(API_URL,{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify(student)

});


const data=await res.json();


setStudents([...students,data]);


};



const deleteStudent=async(id)=>{


await fetch(`${API_URL}/${id}`,{

method:"DELETE"

});


setStudents(
students.filter(s=>s._id!==id)
);


};



const updateStudent=async(student)=>{


const res=await fetch(`${API_URL}/${student._id}`,{

method:"PUT",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify(student)

});


const data=await res.json();



setStudents(

students.map(s=>

s._id===data._id ? data:s

)

);


setEditingStudent(null);


};



return(

<div>

<h1>
Student Management System
</h1>


<StudentForm

addStudent={addStudent}

updateStudent={updateStudent}

editingStudent={editingStudent}

/>


{

students.map(student=>(

<StudentCard

key={student._id}

student={student}

onEdit={setEditingStudent}

onDelete={deleteStudent}

/>


))

}


</div>

);


}


export default App;