"use client";

import { useEffect, useState } from "react";

import StudentForm from "../../../components/students/StudentForm";
import StudentTable from "../../../components/students/StudentTable";
import StudentFilters from "../../../components/students/StudentFilters";

import {
  getStudents,
  createStudent,
  updateStudent,
  deleteStudent,
} from "../../../services/studentService";

import { Student } from "../../../types/student";

const emptyStudent: Student = {
  admission_no: "",
  full_name: "",
  board: "CBSE",
  grade: 6,
  section: "",
  gender: "Male",
  dob: "",
  parent_name: "",
  parent_phone: "",
  email: "",
  status: "Active",
};

export default function StudentsPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [student, setStudent] = useState<Student>(emptyStudent);

  const [editingId, setEditingId] = useState<string | null>(null);

  const [loading, setLoading] = useState(false);

  const [search, setSearch] = useState("");
  const [board, setBoard] = useState("");
  const [grade, setGrade] = useState("");

  useEffect(() => {
    loadStudents();
  }, []);

  async function loadStudents() {
    try {
      const data = await getStudents();
      setStudents(data);
    } catch (error) {
      console.error(error);
    }
  }

  async function handleSave() {
    if (!student.admission_no.trim()) {
      alert("Admission Number is required");
      return;
    }

    if (!student.full_name.trim()) {
      alert("Student Name is required");
      return;
    }

    if (!student.email.trim()) {
      alert("Email is required");
      return;
    }

    setLoading(true);

    try {
      if (editingId) {
        await updateStudent(editingId, student);
      } else {
        await createStudent(student);
      }

      await loadStudents();

      setStudent(emptyStudent);
      setEditingId(null);

      alert("Student saved successfully.");
    } catch (error) {
      console.error(error);
      alert("Unable to save student.");
    }

    setLoading(false);
  }

  function handleEdit(selected: Student) {
    setStudent(selected);
    setEditingId(selected.id ?? null);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  async function handleDelete(id: string) {
    const confirmDelete = confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    try {
      await deleteStudent(id);

      await loadStudents();
    } catch (error) {
      console.error(error);
      alert("Unable to delete student.");
    }
  }

  function clearForm() {
    setStudent(emptyStudent);
    setEditingId(null);
  }

  const filteredStudents = students.filter((s) => {
    const searchMatch =
      s.full_name.toLowerCase().includes(search.toLowerCase()) ||
      s.admission_no.toLowerCase().includes(search.toLowerCase()) ||
      s.email.toLowerCase().includes(search.toLowerCase());

    const boardMatch = board === "" || s.board === board;

    const gradeMatch =
      grade === "" || String(s.grade) === grade;

    return searchMatch && boardMatch && gradeMatch;
  });

  return (
    <div className="space-y-6">

      <div className="flex justify-between items-center">

        <div>
          <h1 className="text-3xl font-bold">
            Student Management
          </h1>

          <p className="text-gray-500 mt-2">
            Manage all students in Questly AI.
          </p>
        </div>

      </div>

      <StudentFilters
        search={search}
        setSearch={setSearch}
        board={board}
        setBoard={setBoard}
        grade={grade}
        setGrade={setGrade}
      />

      <StudentForm
        student={student}
        setStudent={setStudent}
        onSave={handleSave}
        loading={loading}
      />

      <div className="flex justify-end">

        <button
          onClick={clearForm}
          className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-lg"
        >
          Clear Form
        </button>

      </div>

      <StudentTable
        students={filteredStudents}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

    </div>
  );
}