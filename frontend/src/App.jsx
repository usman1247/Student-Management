import { useState, useEffect } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";

import StudentForm from "./components/StudentForm";
import StudentCard from "./components/StudentCard";

import Login from "./pages/Login";
import Signup from "./pages/Signup";

import "./App.css";

const API_URL =
  "https://student-management-production-9d63e429.up.railway.app/api/students";

function StudentManagement() {
  const navigate = useNavigate();

  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);

  const token = localStorage.getItem("token");

  const currentUser = JSON.parse(localStorage.getItem("user"));

  const fetchStudents = async () => {
    try {
      const res = await fetch(API_URL, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      setStudents(data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const addStudent = async (student) => {
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(student),
      });

      const data = await res.json();

      setStudents([...students, data]);
    } catch (err) {
      console.log(err);
    }
  };

  const deleteStudent = async (id) => {
    try {
      await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setStudents(students.filter((s) => s._id !== id));
    } catch (err) {
      console.log(err);
    }
  };

  const updateStudent = async (student) => {
    try {
      const res = await fetch(`${API_URL}/${student._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(student),
      });

      const data = await res.json();

      setStudents(
        students.map((s) =>
          s._id === data._id ? data : s
        )
      );

      setEditingStudent(null);
    } catch (err) {
      console.log(err);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    alert("Logged out successfully!");

    window.location.href = "/login";
  };

  return (
    <div>
      <h1>Student Management System</h1>

      {currentUser && (
        <h3>Welcome {currentUser.name}</h3>
      )}

      <button onClick={logout}>
        Logout
      </button>

      <StudentForm
        addStudent={addStudent}
        updateStudent={updateStudent}
        editingStudent={editingStudent}
      />

      {students.map((student) => (
        <StudentCard
          key={student._id}
          student={student}
          currentUser={currentUser}
          onEdit={setEditingStudent}
          onDelete={deleteStudent}
        />
      ))}
    </div>
  );
}

function App() {
  const token = localStorage.getItem("token");

  return (
    <Routes>
      <Route
        path="/"
        element={
          token ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />

      <Route
        path="/login"
        element={
          token ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <Login />
          )
        }
      />

      <Route
        path="/signup"
        element={<Signup />}
      />

      <Route
        path="/dashboard"
        element={
          token ? (
            <StudentManagement />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />

      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />
    </Routes>
  );
}

export default App;
