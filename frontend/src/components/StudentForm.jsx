import { useState, useEffect } from "react";

function StudentForm({ addStudent, updateStudent, editingStudent }) {
  const [formData, setFormData] = useState({
    name: "",
    education: "",
    email: "",
    skills: "",
  });

  useEffect(() => {
    if (editingStudent) {
      setFormData(editingStudent);
    } else {
      setFormData({
        name: "",
        education: "",
        email: "",
        skills: "",
      });
    }
  }, [editingStudent]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingStudent) {
      updateStudent(formData);
    } else {
      addStudent(formData);
    }

    setFormData({
      name: "",
      education: "",
      email: "",
      skills: "",
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        name="name"
        placeholder="Name"
        value={formData.name}
        onChange={handleChange}
        required
      />

      <input
        type="text"
        name="education"
        placeholder="Education"
        value={formData.education}
        onChange={handleChange}
        required
      />

      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        required
      />

      <input
        type="text"
        name="skills"
        placeholder="Skills"
        value={formData.skills}
        onChange={handleChange}
        required
      />

      <button type="submit">
        {editingStudent ? "Update Student" : "Add Student"}
      </button>
    </form>
  );
}

export default StudentForm;