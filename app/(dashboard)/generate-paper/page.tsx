"use client";

import { useEffect, useState } from "react";

import {
  getBlueprints,
} from "../../../services/blueprintService";

import {
  generatePaper,
} from "../../../services/paperGeneratorService";

export default function GeneratePaperPage() {

  const [blueprints, setBlueprints] = useState<any[]>([]);

  const [selectedBlueprintId, setSelectedBlueprintId] =
    useState("");

  const [selectedBlueprint, setSelectedBlueprint] =
    useState<any>(null);

  const [paper, setPaper] = useState<any[]>([]);

  const [totalMarks, setTotalMarks] =
    useState(0);

  const [loading, setLoading] =
    useState(false);

  useEffect(() => {

    loadBlueprints();

  }, []);

  async function loadBlueprints() {

    const data = await getBlueprints();

    setBlueprints(data || []);

  }

  async function handleBlueprintChange(
    id: string
  ) {

    setSelectedBlueprintId(id);

    const bp = blueprints.find(
      (b) => b.id === Number(id)
    );

    setSelectedBlueprint(bp);

  }

  async function handleGenerate() {

    if (!selectedBlueprint) {

      alert("Please select a blueprint.");

      return;

    }

    setLoading(true);

    try {

      const result =
        await generatePaper(
          {
            board:
              selectedBlueprint.board,

            grade:
              selectedBlueprint.grade,

            subject:
              selectedBlueprint.subject,

            chapter:
              selectedBlueprint.chapter,
          },

          selectedBlueprint
        );

      setPaper(result.questions);

      setTotalMarks(
        result.totalMarks
      );

    } catch (err) {

      console.error(err);

      alert(
        "Unable to generate paper."
      );

    }

    setLoading(false);

  }

  return (

    <div className="space-y-6">

      <div className="flex justify-between items-center">

        <div>

          <h1 className="text-3xl font-bold">

            Smart Paper Generator

          </h1>

          <p className="text-gray-500 mt-2">

            Generate question papers using a Blueprint.

          </p>

        </div>

        <button

          onClick={handleGenerate}

          disabled={loading}

          className="bg-blue-600 text-white px-6 py-3 rounded-lg"

        >

          {loading
            ? "Generating..."
            : "Generate Paper"}

        </button>

      </div>

      <div className="bg-white rounded-xl shadow p-6">

        <label className="font-semibold">

          Select Blueprint

        </label>

        <select

          value={
            selectedBlueprintId
          }

          onChange={(e) =>
            handleBlueprintChange(
              e.target.value
            )
          }

          className="border rounded-lg w-full mt-3 p-3"

        >

          <option value="">

            Select Blueprint

          </option>

          {blueprints.map((bp) => (

            <option
              key={bp.id}
              value={bp.id}
            >

              {bp.name}

            </option>

          ))}

        </select>        {selectedBlueprint && (

          <div className="mt-6 border rounded-xl p-6 bg-gray-50">

            <h2 className="text-xl font-bold mb-4">
              Blueprint Details
            </h2>

            <div className="grid grid-cols-2 gap-6">

              <div>
                <p className="text-gray-500">Board</p>
                <p className="font-semibold">
                  {selectedBlueprint.board}
                </p>
              </div>

              <div>
                <p className="text-gray-500">Grade</p>
                <p className="font-semibold">
                  {selectedBlueprint.grade}
                </p>
              </div>

              <div>
                <p className="text-gray-500">Subject</p>
                <p className="font-semibold">
                  {selectedBlueprint.subject}
                </p>
              </div>

              <div>
                <p className="text-gray-500">Chapter</p>
                <p className="font-semibold">
                  {selectedBlueprint.chapter || "-"}
                </p>
              </div>

              <div>
                <p className="text-gray-500">Target Marks</p>
                <p className="font-semibold">
                  {selectedBlueprint.total_marks}
                </p>
              </div>

              <div>
                <p className="text-gray-500">Generated Marks</p>
                <p className="font-semibold text-blue-600">
                  {totalMarks}
                </p>
              </div>

            </div>

          </div>

        )}

      </div>

      {/* Generated Questions */}

      <div className="bg-white rounded-xl shadow p-6">

        <div className="flex justify-between items-center mb-6">

          <h2 className="text-2xl font-bold">
            Generated Paper
          </h2>

          <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full font-semibold">
            {paper.length} Questions
          </span>

        </div>

        {paper.length === 0 ? (

          <div className="text-center py-16 text-gray-500">

            Select a blueprint and click
            <strong> Generate Paper</strong>

          </div>

        ) : (

          <div className="space-y-5">

            {paper.map((q, index) => (

              <div
                key={q.id}
                className="border rounded-xl p-5 hover:bg-gray-50"
              >

                <div className="flex justify-between">

                  <div>

                    <h3 className="font-bold text-lg">

                      Q{index + 1}. {q.question}

                    </h3>

                    <div className="flex gap-3 mt-4">

                      <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                        {q.question_type}
                      </span>

                      <span className="bg-gray-100 px-3 py-1 rounded-full text-sm">
                        {q.chapter}
                      </span>

                      <span
                        className={`px-3 py-1 rounded-full text-white text-sm ${
                          q.difficulty === "Easy"
                            ? "bg-green-500"
                            : q.difficulty === "Medium"
                            ? "bg-yellow-500"
                            : "bg-red-500"
                        }`}
                      >
                        {q.difficulty}
                      </span>

                    </div>

                  </div>

                  <div className="text-right">

                    <p className="text-2xl font-bold text-blue-600">
                      {q.marks}
                    </p>

                    <p className="text-gray-500 text-sm">
                      Marks
                    </p>

                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>

  );

}
