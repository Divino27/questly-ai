"use client";

import { useEffect, useState } from "react";

import TeacherForm from "../../../components/teachers/TeacherForm";
import TeacherTable from "../../../components/teachers/TeacherTable";
import TeacherFilters from "../../../components/teachers/TeacherFilters";

import Button from "../../../components/ui/Button";

import {
  getTeachers,
  createTeacher,
  updateTeacher,
  deleteTeacher,
} from "../../../services/teacherService";

import { Teacher } from "../../../types/teacher";

const emptyTeacher: Teacher = {
  employee_id: "",
  full_name: "",
  email: "",
  phone: "",
  department: "",
  subject: "",
  qualification: "",
  experience: 0,
  joining_date: "",
  status: "Active",
};

export default function TeachersPage() {
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [teacher, setTeacher] = useState<Teacher>(emptyTeacher);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const [search, setSearch] = useState("");

  useEffect(() => {
    loadTeachers();
  }, []);

  async function loadTeachers() {
    try {
      const data = await getTeachers();
      setTeachers(data);
    } catch (error) {
      console.error(error);
      alert("Failed to load teachers.");
    }
  }

  async function handleSave() {
    if (!teacher.employee_id.trim()) {
      alert("Employee ID is required.");
      return;
    }

    if (!teacher.full_name.trim()) {
      alert("Teacher name is required.");
      return;
    }

    if (!teacher.email.trim()) {
      alert("Email is required.");
      return;
    }

    setLoading(true);

    try {
      if (editingId) {
        await updateTeacher(editingId, teacher);
      } else {
        await createTeacher(teacher);
      }

      await loadTeachers();

      clearForm();

      alert("Teacher saved successfully.");
    } catch (error) {
      console.error(error);
      alert("Unable to save teacher.");
    }

    setLoading(false);
  }

  function handleEdit(selected: Teacher) {
    setTeacher(selected);
    setEditingId(selected.id ?? null);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  async function handleDelete(id: string) {
    if (!confirm("Are you sure you want to delete this teacher?")) return;

    try {
      await deleteTeacher(id);
      await loadTeachers();
    } catch (error) {
      console.error(error);
      alert("Unable to delete teacher.");
    }
  }

  function clearForm() {
    setTeacher(emptyTeacher);
    setEditingId(null);
  }

  const filteredTeachers = teachers.filter((teacher) => {
    return (
      teacher.full_name
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      teacher.employee_id
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      teacher.email
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      teacher.subject
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  });

  return (
    <div className="space-y-6">

      <div className="flex justify-between items-center">

        <div>
          <h1 className="text-3xl font-bold">
            Teacher Management
          </h1>

          <p className="text-gray-500 mt-2">
            Manage teachers and their academic information.
          </p>
        </div>

      </div>

      <TeacherFilters
        search={search}
        setSearch={setSearch}
      />

      <TeacherForm
        teacher={teacher}
        setTeacher={setTeacher}
        onSave={handleSave}
        loading={loading}
      />

      <div className="flex justify-end gap-4">

        <Button
          variant="secondary"
          onClick={clearForm}
        >
          Clear Form
        </Button>

      </div>

      <TeacherTable
        teachers={filteredTeachers}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

    </div>
  );
}