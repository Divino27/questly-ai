"use client";

import { Curriculum } from "../../types/curriculum";

interface CurriculumFormProps {
  curriculum: Curriculum;
  setCurriculum: React.Dispatch<React.SetStateAction<Curriculum>>;
  onSave: () => void;
  loading: boolean;
}

export default function CurriculumForm({
  curriculum,
  setCurriculum,
  onSave,
  loading,
}: CurriculumFormProps) {
  return (
    <div className="bg-white rounded-xl shadow p-6">

      <h2 className="text-2xl font-bold mb-6">
        Curriculum Details
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

        <div>
          <label className="font-medium">Board</label>

          <select
            className="border rounded-lg w-full p-3 mt-2"
            value={curriculum.board}
            onChange={(e) =>
              setCurriculum({
                ...curriculum,
                board: e.target.value,
              })
            }
          >
            <option>CBSE</option>
            <option>ICSE</option>
            <option>State Board</option>
            <option>IB</option>
            <option>IGCSE</option>
          </select>
        </div>

        <div>
          <label className="font-medium">Grade</label>

          <input
            type="number"
            className="border rounded-lg w-full p-3 mt-2"
            value={curriculum.grade}
            onChange={(e) =>
              setCurriculum({
                ...curriculum,
                grade: Number(e.target.value),
              })
            }
          />
        </div>

        <div>
          <label className="font-medium">Subject</label>

          <input
            className="border rounded-lg w-full p-3 mt-2"
            value={curriculum.subject}
            onChange={(e) =>
              setCurriculum({
                ...curriculum,
                subject: e.target.value,
              })
            }
          />
        </div>

        <div>
          <label className="font-medium">Chapter</label>

          <input
            className="border rounded-lg w-full p-3 mt-2"
            value={curriculum.chapter}
            onChange={(e) =>
              setCurriculum({
                ...curriculum,
                chapter: e.target.value,
              })
            }
          />
        </div>

        <div>
          <label className="font-medium">Topic</label>

          <input
            className="border rounded-lg w-full p-3 mt-2"
            value={curriculum.topic}
            onChange={(e) =>
              setCurriculum({
                ...curriculum,
                topic: e.target.value,
              })
            }
          />
        </div>

        <div>
          <label className="font-medium">Learning Outcome</label>

          <input
            className="border rounded-lg w-full p-3 mt-2"
            value={curriculum.learning_outcome}
            onChange={(e) =>
              setCurriculum({
                ...curriculum,
                learning_outcome: e.target.value,
              })
            }
          />
        </div>

        <div>
          <label className="font-medium">Difficulty</label>

          <select
            className="border rounded-lg w-full p-3 mt-2"
            value={curriculum.difficulty}
            onChange={(e) =>
              setCurriculum({
                ...curriculum,
                difficulty: e.target.value,
              })
            }
          >
            <option>Easy</option>
            <option>Medium</option>
            <option>Hard</option>
          </select>
        </div>

        <div>
          <label className="font-medium">Bloom Level</label>

          <select
            className="border rounded-lg w-full p-3 mt-2"
            value={curriculum.bloom_level}
            onChange={(e) =>
              setCurriculum({
                ...curriculum,
                bloom_level: e.target.value,
              })
            }
          >
            <option>Remember</option>
            <option>Understand</option>
            <option>Apply</option>
            <option>Analyze</option>
            <option>Evaluate</option>
            <option>Create</option>
          </select>
        </div>

      </div>

      <div className="mt-8 flex justify-end">
        <button
          onClick={onSave}
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
        >
          {loading ? "Saving..." : "Save Curriculum"}
        </button>
      </div>

    </div>
  );
}