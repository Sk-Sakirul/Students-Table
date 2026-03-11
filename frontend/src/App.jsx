import { useEffect, useState } from "react";
import StudentForm from "./components/StudentForm/StudentForm";
import StudentTable from "./components/StudentTable/StudentTable";
import Pagination from "./components/Pagination/Pagination";
import ConfirmDialog from "./components/ConfirmDialog/ConfirmDialog";
import Loader from "./components/Loader/Loader";
import Toast from "./components/Toast/Toast";

import { FaDownload, FaUserPlus } from "react-icons/fa";

import { initialStudents } from "./data/studentsData";
import { exportStudentsToExcel } from "./utils/exportExcel";

import "./index.css";

function App() {
  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState(null);
  const [toast, setToast] = useState("");

  const [showForm, setShowForm] = useState(false);

  const [search, setSearch] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const studentsPerPage = 8;

  // Simulated loading
  useEffect(() => {
    setTimeout(() => {
      setStudents(initialStudents);
      setLoading(false);
    }, 1200);
  }, []);

  // Filter students
  const filteredStudents = students.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.email.toLowerCase().includes(search.toLowerCase()),
  );

  // Pagination calculation
  const indexLast = currentPage * studentsPerPage;
  const indexFirst = indexLast - studentsPerPage;

  const currentStudents = filteredStudents.slice(indexFirst, indexLast);

  // Add Student
  const addStudent = (student) => {
    const newStudent = {
      ...student,
      id: Date.now(),
    };

    setStudents([...students, newStudent]);

    setToast("Student added successfully");

    setShowForm(false);
  };

  // Update Student
  const updateStudent = (updated) => {
    const updatedList = students.map((s) =>
      s.id === updated.id ? updated : s,
    );

    setStudents(updatedList);

    setEditingStudent(null);

    setToast("Student updated");

    setShowForm(false);
  };

  // Edit handler
  const editStudentHandler = (student) => {
    setEditingStudent(student);
    setShowForm(true);
  };

  // Delete
  const deleteStudent = (id) => {
    setDeleteId(id);
  };

  const confirmDelete = () => {
    setStudents(students.filter((s) => s.id !== deleteId));

    setDeleteId(null);

    setToast("Student deleted");
  };

  // Toast auto hide
  useEffect(() => {
    if (toast) {
      setTimeout(() => setToast(""), 2000);
    }
  }, [toast]);

  if (loading) return <Loader />;

  return (
    <div className="container">
      <h1>Students Management</h1>

      {/* Top Controls */}
      <div className="top-controls">
        <input
          className="search"
          placeholder="Search student..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
        />

        <button
          className="add-btn"
          onClick={() => {
            setEditingStudent(null);
            setShowForm(true);
          }}
        >
          <FaUserPlus />
          Add Student
        </button>

        <button
          className="download-btn"
          onClick={() => exportStudentsToExcel(filteredStudents)}
        >
          <FaDownload />
          Download Excel
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <StudentForm
          addStudent={addStudent}
          updateStudent={updateStudent}
          editingStudent={editingStudent}
          closeForm={() => {
            setShowForm(false);
            setEditingStudent(null);
          }}
        />
      )}

      {/* Student Table */}
      <StudentTable
        students={currentStudents}
        editStudent={editStudentHandler}
        deleteStudent={deleteStudent}
        currentPage={currentPage}
        studentsPerPage={studentsPerPage}
      />

      {/* Pagination */}
      <Pagination
        total={filteredStudents.length}
        perPage={studentsPerPage}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />

      {/* Delete Dialog */}
      {deleteId && (
        <ConfirmDialog
          confirmDelete={confirmDelete}
          cancelDelete={() => setDeleteId(null)}
        />
      )}

      {/* Toast */}
      <Toast message={toast} />
    </div>
  );
}

export default App;