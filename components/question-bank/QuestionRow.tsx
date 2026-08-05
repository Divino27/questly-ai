type QuestionRowProps = {
  id: number;
  question: string;
  marks: number;
  difficulty: string;
};

export default function QuestionRow({
  id,
  question,
  marks,
  difficulty,
}: QuestionRowProps) {
  return (
    <tr className="border-b">
      <td className="py-3">{id}</td>
      <td>{question}</td>
      <td>{marks}</td>
      <td>{difficulty}</td>
      <td>
        <button className="bg-blue-600 text-white px-3 py-1 rounded">
          Edit
        </button>
      </td>
    </tr>
  );
}