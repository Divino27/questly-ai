interface QuestionEditorProps {
  learningOutcome: string;
  setLearningOutcome: (value: string) => void;

  question: string;
  setQuestion: (value: string) => void;
}

export default function QuestionEditor({
  learningOutcome,
  setLearningOutcome,
  question,
  setQuestion,
}: QuestionEditorProps) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-8 space-y-6">

      <div>
        <label className="block font-medium mb-2">
          Learning Outcome
        </label>

        <input
          value={learningOutcome}
          onChange={(e) => setLearningOutcome(e.target.value)}
          className="w-full border rounded-lg p-3"
          placeholder="Enter Learning Outcome"
        />
      </div>

      <div>
        <label className="block font-medium mb-2">
          Question
        </label>

        <textarea
          rows={6}
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          className="w-full border rounded-lg p-3"
          placeholder="Type the complete question here..."
        />
      </div>

    </div>
  );
}