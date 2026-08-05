"use client";

import { useEffect, useState } from "react";

import BlueprintForm from "../../../components/blueprints/BlueprintForm";

import {
  createBlueprint,
  getBlueprints,
} from "../../../services/blueprintService";

export default function BlueprintsPage() {

  const [loading, setLoading] = useState(false);

  const [saved, setSaved] = useState(false);

  const [blueprints, setBlueprints] = useState<any[]>([]);

  // Basic Details

  const [name, setName] = useState("");

  const [board, setBoard] = useState("CBSE");

  const [grade, setGrade] = useState(6);

  const [subject, setSubject] = useState("");

  const [chapter, setChapter] = useState("");

  const [totalMarks, setTotalMarks] = useState(50);

  // Question Distribution

  const [mcq, setMcq] = useState(10);

  const [shortAnswer, setShortAnswer] = useState(5);

  const [longAnswer, setLongAnswer] = useState(2);

  const [caseStudy, setCaseStudy] = useState(1);

  // Difficulty

  const [easy, setEasy] = useState(30);

  const [medium, setMedium] = useState(50);

  const [hard, setHard] = useState(20);

  // Bloom

  const [remember, setRemember] = useState(20);

  const [understand, setUnderstand] = useState(20);

  const [apply, setApply] = useState(20);

  const [analyze, setAnalyze] = useState(20);

  const [evaluate, setEvaluate] = useState(10);

  const [create, setCreate] = useState(10);

  useEffect(() => {

    loadBlueprints();

  }, []);

  async function loadBlueprints() {

    const data = await getBlueprints();

    setBlueprints(data || []);

  }
    async function saveBlueprint() {

    setLoading(true);

    try {

      await createBlueprint({

        name,

        board,

        grade,

        subject,

        chapter,

        total_marks: totalMarks,

        mcq_count: mcq,

        short_count: shortAnswer,

        long_count: longAnswer,

        case_study_count: caseStudy,

        easy_percent: easy,

        medium_percent: medium,

        hard_percent: hard,

        remember_percent: remember,

        understand_percent: understand,

        apply_percent: apply,

        analyze_percent: analyze,

        evaluate_percent: evaluate,

        create_percent: create,

      });

      setSaved(true);

      loadBlueprints();

      setTimeout(() => {

        setSaved(false);

      }, 2000);

    } catch (err) {

      console.error(err);

      alert("Failed to save blueprint.");

    }

    setLoading(false);

  }

  return (

    <div className="space-y-6">

      <div className="flex justify-between items-center">

        <div>

          <h1 className="text-3xl font-bold">

            Blueprint Manager

          </h1>

          <p className="text-gray-500 mt-1">

            Create reusable paper blueprints.

          </p>

        </div>

        <button

          onClick={saveBlueprint}

          disabled={loading}

          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"

        >

          {loading ? "Saving..." : "Save Blueprint"}

        </button>

      </div>

      {saved && (

        <div className="bg-green-100 border border-green-400 text-green-700 rounded-lg p-4">

          ✅ Blueprint saved successfully!

        </div>

      )}
            <BlueprintForm
        name={name}
        setName={setName}

        board={board}
        setBoard={setBoard}

        grade={grade}
        setGrade={setGrade}

        subject={subject}
        setSubject={setSubject}

        chapter={chapter}
        setChapter={setChapter}

        totalMarks={totalMarks}
        setTotalMarks={setTotalMarks}

        mcq={mcq}
        setMcq={setMcq}

        shortAnswer={shortAnswer}
        setShortAnswer={setShortAnswer}

        longAnswer={longAnswer}
        setLongAnswer={setLongAnswer}

        caseStudy={caseStudy}
        setCaseStudy={setCaseStudy}

        easy={easy}
        setEasy={setEasy}

        medium={medium}
        setMedium={setMedium}

        hard={hard}
        setHard={setHard}

        remember={remember}
        setRemember={setRemember}

        understand={understand}
        setUnderstand={setUnderstand}

        apply={apply}
        setApply={setApply}

        analyze={analyze}
        setAnalyze={setAnalyze}

        evaluate={evaluate}
        setEvaluate={setEvaluate}

        create={create}
        setCreate={setCreate}
      />

      {/* Saved Blueprints */}

      <div className="bg-white rounded-xl shadow p-6">

        <h2 className="text-2xl font-bold mb-6">
          Saved Blueprints
        </h2>

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead className="bg-blue-600 text-white">

              <tr>

                <th className="text-left p-3">Name</th>

                <th className="text-left p-3">Board</th>

                <th className="text-left p-3">Grade</th>

                <th className="text-left p-3">Subject</th>

                <th className="text-left p-3">Marks</th>

                <th className="text-left p-3">Actions</th>

              </tr>

            </thead>

            <tbody>

                          {blueprints.length > 0 ? (

                blueprints.map((bp) => (

                  <tr
                    key={bp.id}
                    className="border-b hover:bg-gray-50"
                  >

                    <td className="p-3 font-medium">
                      {bp.name}
                    </td>

                    <td className="p-3">
                      {bp.board}
                    </td>

                    <td className="p-3">
                      {bp.grade}
                    </td>

                    <td className="p-3">
                      {bp.subject}
                    </td>

                    <td className="p-3">
                      {bp.total_marks}
                    </td>

                    <td className="p-3">

                      <div className="flex gap-2">

                        <button
                          className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded"
                        >
                          Edit
                        </button>

                        <button
                          className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
                        >
                          Delete
                        </button>

                      </div>

                    </td>

                  </tr>

                ))

              ) : (

                <tr>

                  <td
                    colSpan={6}
                    className="text-center py-10 text-gray-500"
                  >
                    No blueprints created yet.
                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>

  );

}