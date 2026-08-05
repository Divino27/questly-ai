"use client";

import {
  BOARDS,
  DIFFICULTIES,
  QUESTION_TYPES,
  GRADES,
} from "../../utils/constants";

interface Props {
  board: string;
  setBoard: (value: string) => void;

  grade: number;
  setGrade: (value: number) => void;

  subject: string;
  setSubject: (value: string) => void;

  chapter: string;
  setChapter: (value: string) => void;

  difficulty: string;
  setDifficulty: (value: string) => void;

  questionType: string;
  setQuestionType: (value: string) => void;

  totalMarks: number;
  setTotalMarks: (value: number) => void;

  onGenerate: () => void;
}

export default function Filters({
  board,
  setBoard,

  grade,
  setGrade,

  subject,
  setSubject,

  chapter,
  setChapter,

  difficulty,
  setDifficulty,

  questionType,
  setQuestionType,

  totalMarks,
  setTotalMarks,

  onGenerate,
}: Props) {
  return (
    <div className="bg-white rounded-xl shadow p-8">

      <h2 className="text-2xl font-bold mb-6">
        Paper Filters
      </h2>

      <div className="grid grid-cols-2 gap-6">

        {/* Board */}

        <div>

          <label className="block mb-2 font-medium">
            Board
          </label>

          <select
            value={board}
            onChange={(e) => setBoard(e.target.value)}
            className="w-full border rounded-lg p-3"
          >
            {BOARDS.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>

        </div>

        {/* Grade */}

        <div>

          <label className="block mb-2 font-medium">
            Grade
          </label>

          <select
            value={grade}
            onChange={(e) =>
              setGrade(Number(e.target.value))
            }
            className="w-full border rounded-lg p-3"
          >
            {GRADES.map((g) => (
              <option key={g}>{g}</option>
            ))}
          </select>

        </div>

        {/* Subject */}

        <div>

          <label className="block mb-2 font-medium">
            Subject
          </label>

          <input
            value={subject}
            onChange={(e) =>
              setSubject(e.target.value)
            }
            placeholder="Computer Science"
            className="w-full border rounded-lg p-3"
          />

        </div>
                {/* Chapter */}

        <div>

          <label className="block mb-2 font-medium">
            Chapter
          </label>

          <input
            value={chapter}
            onChange={(e) => setChapter(e.target.value)}
            placeholder="Chapter Name"
            className="w-full border rounded-lg p-3"
          />

        </div>

        {/* Difficulty */}

        <div>

          <label className="block mb-2 font-medium">
            Difficulty
          </label>

          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            className="w-full border rounded-lg p-3"
          >
            {DIFFICULTIES.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>

        </div>

        {/* Question Type */}

        <div>

          <label className="block mb-2 font-medium">
            Question Type
          </label>

          <select
            value={questionType}
            onChange={(e) => setQuestionType(e.target.value)}
            className="w-full border rounded-lg p-3"
          >
            {QUESTION_TYPES.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>

        </div>

        {/* Total Marks */}

        <div>

          <label className="block mb-2 font-medium">
            Total Marks
          </label>

          <input
            type="number"
            value={totalMarks}
            onChange={(e) =>
              setTotalMarks(Number(e.target.value))
            }
            className="w-full border rounded-lg p-3"
          />

        </div>

      </div>

      {/* Generate Button */}

      <div className="mt-8 flex justify-end">

        <button
          onClick={onGenerate}
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium"
        >
          🚀 Generate Paper
        </button>

      </div>

    </div>
  );
}