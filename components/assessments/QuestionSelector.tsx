"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";

interface Props {
  selectedQuestions: number[];
  setSelectedQuestions: (ids: number[]) => void;
}

export default function QuestionSelector({
  selectedQuestions,
  setSelectedQuestions,
}: Props) {
  const [questions, setQuestions] = useState<any[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadQuestions();
  }, []);

  async function loadQuestions() {
    const { data } = await supabase
      .from("questions")
      .select("*")
      .order("id", { ascending: false });

    setQuestions(data || []);
  }

  function toggleQuestion(id: number) {
    if (selectedQuestions.includes(id)) {
      setSelectedQuestions(
        selectedQuestions.filter((q) => q !== id)
      );
    } else {
      setSelectedQuestions([...selectedQuestions, id]);
    }
  }

  const filtered = questions.filter(
    (q) =>
      q.question
        ?.toLowerCase()
        .includes(search.toLowerCase()) ||
      q.subject
        ?.toLowerCase()
        .includes(search.toLowerCase())
  );

  return (
    <div className="bg-white rounded-xl shadow p-6">

      <div className="flex justify-between mb-5">

        <h2 className="text-xl font-bold">
          Select Questions
        </h2>

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search..."
          className="border rounded-lg px-4 py-2 w-72"
        />

      </div>

      <div className="space-y-3 max-h-[500px] overflow-y-auto">

        {filtered.map((q) => (

          <div
            key={q.id}
            className="border rounded-lg p-4 flex justify-between items-center"
          >

            <div>

              <div className="font-semibold">
                {q.question}
              </div>

              <div className="text-sm text-gray-500">
                {q.subject} • {q.chapter}
              </div>

            </div>

            <div className="flex items-center gap-5">

              <span>{q.marks} Marks</span>

              <input
                type="checkbox"
                checked={selectedQuestions.includes(q.id)}
                onChange={() => toggleQuestion(q.id)}
              />

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}