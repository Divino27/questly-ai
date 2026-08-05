interface MCQOptionsProps {
  optionA: string;
  setOptionA: (value: string) => void;

  optionB: string;
  setOptionB: (value: string) => void;

  optionC: string;
  setOptionC: (value: string) => void;

  optionD: string;
  setOptionD: (value: string) => void;

  correctAnswer: string;
  setCorrectAnswer: (value: string) => void;
}

export default function MCQOptions({
  optionA,
  setOptionA,
  optionB,
  setOptionB,
  optionC,
  setOptionC,
  optionD,
  setOptionD,
  correctAnswer,
  setCorrectAnswer,
}: MCQOptionsProps) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-8 space-y-6">

      <h2 className="text-xl font-semibold">
        MCQ Options
      </h2>

      <div className="grid grid-cols-2 gap-4">

        <input
          value={optionA}
          onChange={(e) => setOptionA(e.target.value)}
          placeholder="Option A"
          className="border rounded-lg p-3"
        />

        <input
          value={optionB}
          onChange={(e) => setOptionB(e.target.value)}
          placeholder="Option B"
          className="border rounded-lg p-3"
        />

        <input
          value={optionC}
          onChange={(e) => setOptionC(e.target.value)}
          placeholder="Option C"
          className="border rounded-lg p-3"
        />

        <input
          value={optionD}
          onChange={(e) => setOptionD(e.target.value)}
          placeholder="Option D"
          className="border rounded-lg p-3"
        />

      </div>

      <div>
        <label className="block font-medium mb-2">
          Correct Answer
        </label>

        <select
          value={correctAnswer}
          onChange={(e) => setCorrectAnswer(e.target.value)}
          className="w-full border rounded-lg p-3"
        >
          <option value="">Select Correct Answer</option>
          <option value="A">Option A</option>
          <option value="B">Option B</option>
          <option value="C">Option C</option>
          <option value="D">Option D</option>
        </select>
      </div>

    </div>
  );
}