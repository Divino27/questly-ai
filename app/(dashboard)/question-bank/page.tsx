"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export default function QuestionBank() {
  const router = useRouter();

  const [questions, setQuestions] = useState<any[]>([]);
  const [search, setSearch] = useState("");

  async function loadQuestions() {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/questions?select=*&order=id.desc`,
      {
        headers: {
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${SUPABASE_KEY}`,
        },
      }
    );

    const data = await res.json();
    setQuestions(data || []);
  }

  async function deleteQuestion(id: number) {
    if (!confirm("Delete this question?")) return;

    await fetch(`${SUPABASE_URL}/rest/v1/questions?id=eq.${id}`, {
      method: "DELETE",
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
      },
    });

    loadQuestions();
  }

  useEffect(() => {
    loadQuestions();
  }, []);

  const filtered = questions.filter((q) =>
    `${q.subject} ${q.chapter} ${q.topic} ${q.question}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="p-8">

      <div className="flex justify-between items-center mb-6">

        <h1 className="text-3xl font-bold">
          Question Bank
        </h1>

        <input
          type="text"
          placeholder="Search subject, chapter, topic..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded-lg px-4 py-2 w-80"
        />

      </div>

      <div className="bg-white rounded-xl shadow overflow-auto">

        <table className="w-full">

          <thead className="bg-blue-600 text-white">

            <tr>
              <th className="p-3">Board</th>
              <th className="p-3">Grade</th>
              <th className="p-3">Subject</th>
              <th className="p-3">Chapter</th>
              <th className="p-3">Topic</th>
              <th className="p-3">Type</th>
              <th className="p-3">Marks</th>
              <th className="p-3">Actions</th>
            </tr>

          </thead>

          <tbody>

            {filtered.length === 0 ? (

              <tr>
                <td
                  colSpan={8}
                  className="text-center p-8 text-gray-500"
                >
                  No questions found.
                </td>
              </tr>

            ) : (

              filtered.map((q) => (

                <tr
                  key={q.id}
                  className="border-b hover:bg-gray-50"
                >

                  <td className="p-3">{q.board}</td>
                  <td className="p-3">{q.grade}</td>
                  <td className="p-3">{q.subject}</td>
                  <td className="p-3">{q.chapter}</td>
                  <td className="p-3">{q.topic}</td>
                  <td className="p-3">{q.question_type}</td>
                  <td className="p-3">{q.marks}</td>

                  <td className="p-3">

                    <div className="flex gap-2">

                      <button
                        onClick={() =>
                          router.push(`/add-question?id=${q.id}`)
                        }
                        className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => deleteQuestion(q.id)}
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                      >
                        Delete
                      </button>

                    </div>

                  </td>

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}