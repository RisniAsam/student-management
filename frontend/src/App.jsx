import { useEffect, useState } from "react";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";
import StudentDetails from "./components/StudentDetails";

import {
  getStudents,
  getStudent,
  createStudent,
  updateStudent,
  deleteStudent,
} from "./services/api";

import "./App.css";

const initialForm = {
  name: "",
  email: "",
  age: "",
  course: "",
};

function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const editing = Boolean(editingId);

  const fetchStudents = async () => {
    try {
      setError("");

      const data = await getStudents();
      setStudents(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const resetForm = () => {
    setForm(initialForm);
    setEditingId(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");

    const studentData = {
      ...form,
      age: Number(form.age),
    };

    try {
      if (editingId) {
        await updateStudent(editingId, studentData);
      } else {
        await createStudent(studentData);
      }

      resetForm();
      await fetchStudents();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (student) => {
    setForm({
      name: student.name,
      email: student.email,
      age: String(student.age),
      course: student.course,
    });

    setEditingId(student._id);
    setSelectedStudent(null);
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this student?",
    );

    if (!confirmed) return;

    try {
      setError("");
      await deleteStudent(id);
      await fetchStudents();

      if (selectedStudent?._id === id) {
        setSelectedStudent(null);
      }
    } catch (err) {
      setError(err.message);
    }
  };

  const handleView = async (id) => {
    try {
      setError("");
      const student = await getStudent(id);
      setSelectedStudent(student);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main className="container">
      <h1>Student Management System</h1>

      {error && <p className="error">{error}</p>}

      <StudentForm
        form={form}
        setForm={setForm}
        onSubmit={handleSubmit}
        editing={editing}
        saving={saving}
        onCancel={resetForm}
      />

      <StudentDetails
        student={selectedStudent}
        onClose={() => setSelectedStudent(null)}
      />

      {loading ? (
        <p>Loading students...</p>
      ) : (
        <StudentList
          students={students}
          onView={handleView}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}
    </main>
  );
}

export default App;
