"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import { supabase } from "../../lib/supabase";

import {
  createAssessment,
  getAssessment,
  updateAssessment,
} from "../../services/assessmentService";

import QuestionSelector from "../../components/assessments/QuestionSelector";

export default function CreateAssessmentPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const editId = searchParams.get("id");

  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  // Assessment Details

  const [title, setTitle] = useState("");

  const [board, setBoard] = useState("CBSE");

  const [grade, setGrade] = useState(6);

  const [subject, setSubject] = useState("");

  const [duration, setDuration] = useState(60);

  const [instructions, setInstructions] = useState("");

  // Selected Questions

  const [selectedQuestions, setSelectedQuestions] =
    useState<number[]>([]);

  const [totalMarks, setTotalMarks] = useState(0);

  // Load assessment for editing

  useEffect(() => {
    if (!editId) return;

    async function loadAssessment() {
      setLoading(true);

      try {
        const data = await getAssessment(Number(editId));

        if (!data) return;

        setTitle(data.title || "");

        setBoard(data.board || "CBSE");

        setGrade(data.grade || 6);

        setSubject(data.subject || "");

        setDuration(data.duration || 60);

        setInstructions(data.instructions || "");

      } catch (err) {
        console.error(err);
      }

      setLoading(false);
    }

    loadAssessment();

  }, [editId]);
    // Calculate Total Marks

  useEffect(() => {
    async function calculateMarks() {
      if (selectedQuestions.length === 0) {
        setTotalMarks(0);
        return;
      }

      const { data, error } = await supabase
        .from("questions")
        .select("id, marks")
        .in("id", selectedQuestions);

      if (error) {
        console.error(error);
        return;
      }

      const total =
        data?.reduce(
          (sum: number, q: any) => sum + (q.marks || 0),
          0
        ) || 0;

      setTotalMarks(total);
    }

    calculateMarks();

  }, [selectedQuestions]);

  // Save Assessment

  async function saveAssessment() {
    if (!title.trim()) {
      alert("Please enter Assessment Title.");
      return;
    }

    setLoading(true);

    const assessmentData = {
      title,
      board,
      grade,
      subject,
      duration,
      instructions,
      total_marks: totalMarks,
    };

    try {

      if (editId) {

        await updateAssessment(
          Number(editId),
          assessmentData
        );

      } else {

        await createAssessment(
          assessmentData
        );

      }

      setSaved(true);

      setTimeout(() => {
        router.push("/assessments");
      }, 1200);

    } catch (err) {

      console.error(err);

      alert("Failed to save assessment.");

    }

    setLoading(false);

  }

  return (
    <div className="space-y-6">
      {/* Header */}

      <div className="flex justify-between items-center">

        <div>

          <h1 className="text-3xl font-bold text-gray-800">

            {editId
              ? "Edit Assessment"
              : "Create Assessment"}

          </h1>

          <p className="text-gray-500 mt-1">

            Build an assessment by selecting questions
            from your Question Bank.

          </p>

        </div>

        <button
          onClick={saveAssessment}
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-6 py-3 rounded-lg"
        >
          {loading
            ? "Saving..."
            : editId
            ? "Update Assessment"
            : "Save Assessment"}
        </button>

      </div>

      {saved && (

        <div className="bg-green-100 border border-green-400 text-green-700 rounded-lg p-4">

          ✅ Assessment saved successfully.

        </div>

      )}

      {/* Assessment Details */}

      <div className="bg-white rounded-xl shadow p-8">

        <h2 className="text-2xl font-bold mb-6">

          Assessment Details

        </h2>

        <div className="grid grid-cols-2 gap-6">

          <div>

            <label className="block mb-2 font-medium">

              Assessment Title

            </label>

            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Unit Test 1"
              className="w-full border rounded-lg p-3"
            />

          </div>

          <div>

            <label className="block mb-2 font-medium">

              Board

            </label>

            <select
              value={board}
              onChange={(e) => setBoard(e.target.value)}
              className="w-full border rounded-lg p-3"
            >

              <option>CBSE</option>
              <option>ICSE</option>
              <option>NIOS</option>
              <option>IGCSE</option>

            </select>

          </div>

          <div>

            <label className="block mb-2 font-medium">

              Grade

            </label>

            <input
              type="number"
              value={grade}
              onChange={(e) =>
                setGrade(Number(e.target.value))
              }
              className="w-full border rounded-lg p-3"
            />

          </div>

          <div>

            <label className="block mb-2 font-medium">

              Subject

            </label>

            <input
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Computer Science"
              className="w-full border rounded-lg p-3"
            />

          </div>
                    <div>

            <label className="block mb-2 font-medium">
              Duration (Minutes)
            </label>

            <input
              type="number"
              value={duration}
              onChange={(e) =>
                setDuration(Number(e.target.value))
              }
              className="w-full border rounded-lg p-3"
            />

          </div>

          <div>

            <label className="block mb-2 font-medium">
              Instructions
            </label>

            <textarea
              rows={4}
              value={instructions}
              onChange={(e) =>
                setInstructions(e.target.value)
              }
              className="w-full border rounded-lg p-3"
              placeholder="Enter instructions for students..."
            />

          </div>

        </div>

      </div>

      {/* Question Selector */}

      <QuestionSelector
        selectedQuestions={selectedQuestions}
        setSelectedQuestions={setSelectedQuestions}
      />

      {/* Assessment Summary */}

      <div className="bg-blue-50 rounded-xl shadow p-6">

        <h2 className="text-2xl font-bold mb-6">
          Assessment Summary
        </h2>

        <div className="grid grid-cols-2 gap-6">

          <div>

            <p className="text-gray-500">
              Selected Questions
            </p>

            <p className="text-4xl font-bold text-blue-700">
              {selectedQuestions.length}
            </p>

          </div>

          <div>

            <p className="text-gray-500">
              Total Marks
            </p>

            <p className="text-4xl font-bold text-green-600">
              {totalMarks}
            </p>

          </div>

        </div>

      </div>

    </div>

  );

}
