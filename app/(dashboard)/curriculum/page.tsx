"use client";

import { useEffect, useState } from "react";

import CurriculumForm from "../../../components/curriculum/CurriculumForm";
import CurriculumFilters from "../../../components/curriculum/CurriculumFilters";
import CurriculumTable from "../../../components/curriculum/CurriculumTable";

import {
  getCurriculum,
  createCurriculum,
  updateCurriculum,
  deleteCurriculum,
} from "../../../services/curriculumService";

import { Curriculum } from "../../../types/curriculum";

const emptyCurriculum: Curriculum = {
  board: "CBSE",
  grade: 6,
  subject: "",
  chapter: "",
  topic: "",
  learning_outcome: "",
  difficulty: "Medium",
  bloom_level: "Understand",
};

export default function CurriculumPage() {
  const [curriculum, setCurriculum] = useState<Curriculum[]>([]);
  const [item, setItem] = useState<Curriculum>(emptyCurriculum);

  const [editingId, setEditingId] = useState<string | null>(null);

  const [loading, setLoading] = useState(false);

  const [search, setSearch] = useState("");

  useEffect(() => {
    loadCurriculum();
  }, []);

  async function loadCurriculum() {
    try {
      const data = await getCurriculum();
      setCurriculum(data);
    } catch (error) {
      console.error(error);
      alert("Failed to load curriculum.");
    }
  }

  async function handleSave() {
    if (!item.subject.trim()) {
      alert("Subject is required.");
      return;
    }

    if (!item.chapter.trim()) {
      alert("Chapter is required.");
      return;
    }

    if (!item.topic.trim()) {
      alert("Topic is required.");
      return;
    }

    if (!item.learning_outcome.trim()) {
      alert("Learning Outcome is required.");
      return;
    }

    setLoading(true);

    try {
      if (editingId) {
        await updateCurriculum(editingId, item);
      } else {
        await createCurriculum(item);
      }

      await loadCurriculum();

      clearForm();

      alert("Curriculum saved successfully.");
    } catch (error) {
      console.error(error);
      alert("Unable to save curriculum.");
    }

    setLoading(false);
  }

  function handleEdit(selected: Curriculum) {
    setItem(selected);
    setEditingId(selected.id ?? null);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  async function handleDelete(id: string) {
    const confirmed = confirm(
      "Are you sure you want to delete this curriculum?"
    );

    if (!confirmed) return;

    try {
      await deleteCurriculum(id);
      await loadCurriculum();
    } catch (error) {
      console.error(error);
      alert("Unable to delete curriculum.");
    }
  }

  function clearForm() {
    setItem(emptyCurriculum);
    setEditingId(null);
  }

  const filteredCurriculum = curriculum.filter((row) => {
    const keyword = search.toLowerCase();

    return (
      row.subject.toLowerCase().includes(keyword) ||
      row.chapter.toLowerCase().includes(keyword) ||
      row.topic.toLowerCase().includes(keyword) ||
      row.learning_outcome.toLowerCase().includes(keyword) ||
      row.board.toLowerCase().includes(keyword)
    );
  });

  return (
    <div className="space-y-6">

      <div className="flex justify-between items-center">

        <div>

          <h1 className="text-3xl font-bold">
            Curriculum Management
          </h1>

          <p className="text-gray-500 mt-2">
            Manage Boards, Grades, Subjects, Chapters and Learning Outcomes.
          </p>

        </div>

      </div>

      <CurriculumFilters
        search={search}
        setSearch={setSearch}
      />

      <CurriculumForm
        curriculum={item}
        setCurriculum={setItem}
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

      <CurriculumTable
        curriculum={filteredCurriculum}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

    </div>
  );
}