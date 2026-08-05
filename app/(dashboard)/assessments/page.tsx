"use client";

import { useEffect, useState } from "react";

import AssessmentForm from "../../../components/assessments/AssessmentForm";
import AssessmentFilters from "../../../components/assessments/AssessmentFilters";
import AssessmentTable from "../../../components/assessments/AssessmentTable";

import {
  getAssessments,
  createAssessment,
  updateAssessment,
  deleteAssessment,
} from "../../../services/assessmentService";

import { Assessment } from "../../../types/assessment";

const emptyAssessment: Assessment = {
  assessment_name: "",
  board: "CBSE",
  grade: 1,
  subject: "",
  chapter: "",
  assessment_type: "Worksheet",
  total_marks: 0,
  duration: 0,
  exam_date: "",
  instructions: "",
  status: "Draft",
};

export default function AssessmentsPage() {
  const [assessments, setAssessments] = useState<Assessment[]>([]);
  const [assessment, setAssessment] =
    useState<Assessment>(emptyAssessment);

  const [editingId, setEditingId] = useState<string | null>(null);

  const [loading, setLoading] = useState(false);

  const [search, setSearch] = useState("");

  const [board, setBoard] = useState("");
  const [grade, setGrade] = useState("");
  const [status, setStatus] = useState("");
  const [assessmentType, setAssessmentType] = useState("");

  useEffect(() => {
    loadAssessments();
  }, []);
  async function loadAssessments() {
  try {
    const data = await getAssessments();
    setAssessments(data);
  } catch (error) {
    console.error(error);
    alert("Failed to load assessments.");
  }
}

async function handleSave() {
  if (!assessment.assessment_name.trim()) {
    alert("Assessment Name is required.");
    return;
  }

  if (!assessment.subject.trim()) {
    alert("Subject is required.");
    return;
  }

  setLoading(true);

  try {
    if (editingId) {
      await updateAssessment(editingId, assessment);
    } else {
      await createAssessment(assessment);
    }

    await loadAssessments();

    clearForm();

    alert("Assessment saved successfully.");
  } catch (error) {
    console.error(error);
    alert("Unable to save assessment.");
  }

  setLoading(false);
}

function handleEdit(selected: Assessment) {
  setAssessment(selected);
  setEditingId(selected.id ?? null);

  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}

async function handleDelete(id: string) {
  const confirmDelete = confirm(
    "Are you sure you want to delete this assessment?"
  );

  if (!confirmDelete) return;

  try {
    await deleteAssessment(id);
    await loadAssessments();
  } catch (error) {
    console.error(error);
    alert("Unable to delete assessment.");
  }
}

function clearForm() {
  setAssessment(emptyAssessment);
  setEditingId(null);
}
const filteredAssessments = assessments.filter((a) => {
  const searchMatch =
    a.assessment_name
      .toLowerCase()
      .includes(search.toLowerCase()) ||
    a.subject
      .toLowerCase()
      .includes(search.toLowerCase()) ||
    a.chapter
      .toLowerCase()
      .includes(search.toLowerCase());

  const boardMatch =
    board === "" || a.board === board;

  const gradeMatch =
    grade === "" || String(a.grade) === grade;

  const statusMatch =
    status === "" || a.status === status;

  const assessmentTypeMatch =
    assessmentType === "" ||
    a.assessment_type === assessmentType;

  return (
    searchMatch &&
    boardMatch &&
    gradeMatch &&
    statusMatch &&
    assessmentTypeMatch
  );
});

const totalAssessments = assessments.length;

const publishedAssessments = assessments.filter(
  (a) => a.status === "Published"
).length;

const draftAssessments = assessments.filter(
  (a) => a.status === "Draft"
).length;
return (
  <div className="space-y-6">

    <div className="flex justify-between items-center">

      <div>
        <h1 className="text-3xl font-bold">
          Assessment Management
        </h1>

        <p className="text-gray-500 mt-2">
          Create and manage assessments.
        </p>
      </div>

    </div>

    {/* Statistics */}

    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

      <div className="bg-white rounded-xl shadow p-6">

        <h3 className="text-gray-500 text-sm">
          Total Assessments
        </h3>

        <p className="text-3xl font-bold mt-2">
          {totalAssessments}
        </p>

      </div>

      <div className="bg-white rounded-xl shadow p-6">

        <h3 className="text-gray-500 text-sm">
          Published
        </h3>

        <p className="text-3xl font-bold text-green-600 mt-2">
          {publishedAssessments}
        </p>

      </div>

      <div className="bg-white rounded-xl shadow p-6">

        <h3 className="text-gray-500 text-sm">
          Draft
        </h3>

        <p className="text-3xl font-bold text-yellow-600 mt-2">
          {draftAssessments}
        </p>

      </div>

    </div>

    <AssessmentFilters
      search={search}
      setSearch={setSearch}
      board={board}
      setBoard={setBoard}
      grade={grade}
      setGrade={setGrade}
      status={status}
      setStatus={setStatus}
      assessmentType={assessmentType}
      setAssessmentType={setAssessmentType}
    />

    <AssessmentForm
      assessment={assessment}
      setAssessment={setAssessment}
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

    <AssessmentTable
      assessments={filteredAssessments}
      onEdit={handleEdit}
      onDelete={handleDelete}
    />

  </div>
);
}