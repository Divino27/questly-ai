"use client";

interface Question {
  id: number;
  question: string;
  subject: string;
  chapter: string;
  marks: number;
  difficulty: string;
  question_type: string;
}

interface Props {
  questions: Question[];
  selectedQuestions: number[];
  setSelectedQuestions: (ids: number[]) => void;
}

export default function QuestionList({
  questions,
  selectedQuestions,
  setSelectedQuestions,
}: Props) {

  function toggleQuestion(id: number) {

    if (selectedQuestions.includes(id)) {

      setSelectedQuestions(
        selectedQuestions.filter((q) => q !== id)
      );

    } else {

      setSelectedQuestions([
        ...selectedQuestions,
        id,
      ]);

    }

  }

  return (

    <div className="bg-white rounded-xl shadow p-8">

      <h2 className="text-2xl font-bold mb-6">

        Available Questions

      </h2>

      {questions.length === 0 && (

        <div className="text-center text-gray-500 py-10">

          No questions found.

        </div>

      )}

      <div className="space-y-4">

        {questions.map((q) => (

          <div
            key={q.id}
            className="border rounded-xl p-5 hover:bg-gray-50"
          >

            <div className="flex justify-between items-start">

              <div className="flex gap-4">

                <input
                  type="checkbox"
                  checked={selectedQuestions.includes(q.id)}
                  onChange={() => toggleQuestion(q.id)}
                  className="mt-1"
                />

                <div>

                  <p className="font-semibold">

                    {q.question}

                  </p>

                  <div className="flex gap-3 mt-3 text-sm">

                    <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full">

                      {q.subject}

                    </span>

                    <span className="bg-gray-100 px-3 py-1 rounded-full">

                      {q.chapter}

                    </span>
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

                    <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full">
                      {q.question_type}
                    </span>

                  </div>

                </div>

              </div>

              <div className="text-right">

                <div className="text-xl font-bold text-blue-600">
                  {q.marks}
                </div>

                <div className="text-sm text-gray-500">
                  Marks
                </div>

              </div>

            </div>

          </div>

        ))}

      </div>

      {/* Summary */}

      <div className="mt-8 border-t pt-6 flex justify-between items-center">

        <div>

          <p className="text-gray-500">
            Questions Selected
          </p>

          <h3 className="text-2xl font-bold">
            {selectedQuestions.length}
          </h3>

        </div>

        <button
          className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg"
        >
          Add Selected Questions
        </button>

      </div>

    </div>

  );

}