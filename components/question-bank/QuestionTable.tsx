"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";

export default function QuestionTable() {
  const [search, setSearch] = useState("");
  const [difficultyFilter, setDifficultyFilter] = useState("All");

  const [questions, setQuestions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  async function loadQuestions() {
    const { data, error } = await supabase
      .from("questions")
      .select("*")
      .order("id", { ascending: false });

    if (!error && data) {
      setQuestions(data);
    }

    setLoading(false);
  }

  useEffect(() => {
    loadQuestions();
  }, []);

  async function deleteQuestion(id: number) {
    const ok = confirm("Delete this question?");

    if (!ok) return;

    await supabase.from("questions").delete().eq("id", id);

    loadQuestions();
  }

  const filteredQuestions = questions.filter((q) => {
    const question = q.question || "";
    const subject = q.subject || "";

    const matchesSearch =
      question.toLowerCase().includes(search.toLowerCase()) ||
      subject.toLowerCase().includes(search.toLowerCase());

    const matchesDifficulty =
      difficultyFilter === "All" ||
      q.difficulty === difficultyFilter;

    return matchesSearch && matchesDifficulty;
  });

  const easyCount = questions.filter(
    (q) => q.difficulty === "Easy"
  ).length;

  const mediumCount = questions.filter(
    (q) => q.difficulty === "Medium"
  ).length;

  const hardCount = questions.filter(
    (q) => q.difficulty === "Hard"
  ).length;

  if (loading) {
    return (
      <div className="text-center py-20 text-gray-500">
        Loading Questions...
      </div>
    );
  }

  return (
    <div className="space-y-6">

      {/* Statistics */}

      <div className="grid grid-cols-4 gap-4">

        <div className="bg-blue-600 text-white rounded-xl p-5">
          <h3>Total Questions</h3>
          <p className="text-3xl font-bold">{questions.length}</p>
        </div>

        <div className="bg-green-500 text-white rounded-xl p-5">
          <h3>Easy</h3>
          <p className="text-3xl font-bold">{easyCount}</p>
        </div>

        <div className="bg-yellow-500 text-white rounded-xl p-5">
          <h3>Medium</h3>
          <p className="text-3xl font-bold">{mediumCount}</p>
        </div>

        <div className="bg-red-500 text-white rounded-xl p-5">
          <h3>Hard</h3>
          <p className="text-3xl font-bold">{hardCount}</p>
        </div>

      </div>

      <div className="bg-white rounded-xl shadow p-6">

        <div className="flex justify-between mb-6">

          <h2 className="text-2xl font-bold">
            Question Bank
          </h2>

          <div className="flex gap-3">

            <input
              className="border rounded-lg px-4 py-2 w-72"
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              className="border rounded-lg px-4 py-2"
              value={difficultyFilter}
              onChange={(e) =>
                setDifficultyFilter(e.target.value)
              }
            >
              <option>All</option>
              <option>Easy</option>
              <option>Medium</option>
              <option>Hard</option>
            </select>

          </div>

        </div>

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead className="bg-blue-600 text-white">

              <tr>
                <th className="p-3 text-left">ID</th>
                <th className="p-3 text-left">Board</th>
                <th className="p-3 text-left">Grade</th>
                <th className="p-3 text-left">Subject</th>
                <th className="p-3 text-left">Question</th>
                <th className="p-3 text-left">Marks</th>
                <th className="p-3 text-left">Difficulty</th>
                <th className="p-3 text-center">Actions</th>
              </tr>

            </thead>

            <tbody>

              {filteredQuestions.map((q) => (

                <tr
                  key={q.id}
                  className="border-b hover:bg-gray-50"
                >

                  <td className="p-3">{q.id}</td>
                  <td className="p-3">{q.board}</td>
                  <td className="p-3">{q.grade}</td>
                  <td className="p-3">{q.subject}</td>
                  <td className="p-3">{q.question}</td>
                  <td className="p-3">{q.marks}</td>

                  <td className="p-3">
                    <span
                      className={`px-3 py-1 rounded-full text-white ${
                        q.difficulty === "Easy"
                          ? "bg-green-500"
                          : q.difficulty === "Medium"
                          ? "bg-yellow-500"
                          : "bg-red-500"
                      }`}
                    >
                      {q.difficulty}
                    </span>
                  </td>

                  <td className="p-3">

                    <div className="flex justify-center gap-2">

                      <button
                        onClick={() =>
                          window.location.href =
                            `/add-question?id=${q.id}`
                        }
                        className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => deleteQuestion(q.id)}
                        className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
                      >
                        Delete
                      </button>

                    </div>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}