interface SolutionSectionProps {
  solution: string;
  setSolution: (value: string) => void;

  explanation: string;
  setExplanation: (value: string) => void;
}

export default function SolutionSection({
  solution,
  setSolution,
  explanation,
  setExplanation,
}: SolutionSectionProps) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-8 space-y-6">

      <div>
        <label className="block font-medium mb-2">
          Solution
        </label>

        <textarea
          rows={5}
          value={solution}
          onChange={(e) => setSolution(e.target.value)}
          className="w-full border rounded-lg p-3"
          placeholder="Enter solution..."
        />
      </div>

      <div>
        <label className="block font-medium mb-2">
          Explanation
        </label>

        <textarea
          rows={5}
          value={explanation}
          onChange={(e) => setExplanation(e.target.value)}
          className="w-full border rounded-lg p-3"
          placeholder="Enter explanation..."
        />
      </div>

    </div>
  );
}