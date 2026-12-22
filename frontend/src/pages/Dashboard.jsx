import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import StudentForm from "../components/StudentForm";
import StudentCard from "../components/StudentCard";

const API_URL =
  "https://student-management-production-9d63e429.up.railway.app/api/students";

function Dashboard() {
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

  const deleteStudent = async (id) => {
    try {
      await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setStudents(
        students.filter((s) => s._id !== id)
      );
    } catch (err) {
      console.log(err);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");

    window.location.reload();
  };

  return (
    <div>

      <h1>Student Management System</h1>

      {currentUser && (
        <h2>Welcome, {currentUser.name}</h2>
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

export default Dashboard;
