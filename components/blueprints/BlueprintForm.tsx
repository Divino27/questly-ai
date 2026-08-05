"use client";

interface Props {
  name: string;
  setName: (value: string) => void;

  board: string;
  setBoard: (value: string) => void;

  grade: number;
  setGrade: (value: number) => void;

  subject: string;
  setSubject: (value: string) => void;

  chapter: string;
  setChapter: (value: string) => void;

  totalMarks: number;
  setTotalMarks: (value: number) => void;

  mcq: number;
  setMcq: (value: number) => void;

  shortAnswer: number;
  setShortAnswer: (value: number) => void;

  longAnswer: number;
  setLongAnswer: (value: number) => void;

  caseStudy: number;
  setCaseStudy: (value: number) => void;

  easy: number;
  setEasy: (value: number) => void;

  medium: number;
  setMedium: (value: number) => void;

  hard: number;
  setHard: (value: number) => void;

  remember: number;
  setRemember: (value: number) => void;

  understand: number;
  setUnderstand: (value: number) => void;

  apply: number;
  setApply: (value: number) => void;

  analyze: number;
  setAnalyze: (value: number) => void;

  evaluate: number;
  setEvaluate: (value: number) => void;

  create: number;
  setCreate: (value: number) => void;
}

export default function BlueprintForm({
  name,
  setName,

  board,
  setBoard,

  grade,
  setGrade,

  subject,
  setSubject,

  chapter,
  setChapter,

  totalMarks,
  setTotalMarks,

  mcq,
  setMcq,

  shortAnswer,
  setShortAnswer,

  longAnswer,
  setLongAnswer,

  caseStudy,
  setCaseStudy,

  easy,
  setEasy,

  medium,
  setMedium,

  hard,
  setHard,

  remember,
  setRemember,

  understand,
  setUnderstand,

  apply,
  setApply,

  analyze,
  setAnalyze,

  evaluate,
  setEvaluate,

  create,
  setCreate,

}: Props) {

  return (

    <div className="bg-white rounded-xl shadow p-8 space-y-8">

      <h2 className="text-2xl font-bold">

        Blueprint Details

      </h2>

      <div className="grid grid-cols-2 gap-6">

        <div>

          <label className="font-medium">
            Blueprint Name
          </label>

          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border rounded-lg w-full mt-2 p-3"
            placeholder="Grade 6 Midterm"
          />

        </div>

        <div>

          <label className="font-medium">
            Board
          </label>

          <select
            value={board}
            onChange={(e) => setBoard(e.target.value)}
            className="border rounded-lg w-full mt-2 p-3"
          >
            <option>CBSE</option>
            <option>ICSE</option>
            <option>NIOS</option>
          </select>

        </div>

        <div>

          <label className="font-medium">
            Grade
          </label>

          <input
            type="number"
            value={grade}
            onChange={(e) => setGrade(Number(e.target.value))}
            className="border rounded-lg w-full mt-2 p-3"
          />

        </div>

        <div>

          <label className="font-medium">
            Subject
          </label>

          <input
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="border rounded-lg w-full mt-2 p-3"
          />

        </div>
                <div>

          <label className="font-medium">
            Chapter
          </label>

          <input
            value={chapter}
            onChange={(e) => setChapter(e.target.value)}
            className="border rounded-lg w-full mt-2 p-3"
          />

        </div>

        <div>

          <label className="font-medium">
            Total Marks
          </label>

          <input
            type="number"
            value={totalMarks}
            onChange={(e) => setTotalMarks(Number(e.target.value))}
            className="border rounded-lg w-full mt-2 p-3"
          />

        </div>

      </div>

      {/* Question Distribution */}

      <div>

        <h3 className="text-xl font-semibold mb-5">

          Question Distribution

        </h3>

        <div className="grid grid-cols-4 gap-6">

          <div>

            <label>MCQ</label>

            <input
              type="number"
              value={mcq}
              onChange={(e) => setMcq(Number(e.target.value))}
              className="border rounded-lg w-full mt-2 p-3"
            />

          </div>

          <div>

            <label>Short Answer</label>

            <input
              type="number"
              value={shortAnswer}
              onChange={(e) =>
                setShortAnswer(Number(e.target.value))
              }
              className="border rounded-lg w-full mt-2 p-3"
            />

          </div>

          <div>

            <label>Long Answer</label>

            <input
              type="number"
              value={longAnswer}
              onChange={(e) =>
                setLongAnswer(Number(e.target.value))
              }
              className="border rounded-lg w-full mt-2 p-3"
            />

          </div>

          <div>

            <label>Case Study</label>

            <input
              type="number"
              value={caseStudy}
              onChange={(e) =>
                setCaseStudy(Number(e.target.value))
              }
              className="border rounded-lg w-full mt-2 p-3"
            />

          </div>

        </div>

      </div>
            {/* Difficulty Distribution */}

      <div>

        <h3 className="text-xl font-semibold mb-5">
          Difficulty Distribution (%)
        </h3>

        <div className="grid grid-cols-3 gap-6">

          <div>

            <label>Easy</label>

            <input
              type="number"
              value={easy}
              onChange={(e) => setEasy(Number(e.target.value))}
              className="border rounded-lg w-full mt-2 p-3"
            />

          </div>

          <div>

            <label>Medium</label>

            <input
              type="number"
              value={medium}
              onChange={(e) => setMedium(Number(e.target.value))}
              className="border rounded-lg w-full mt-2 p-3"
            />

          </div>

          <div>

            <label>Hard</label>

            <input
              type="number"
              value={hard}
              onChange={(e) => setHard(Number(e.target.value))}
              className="border rounded-lg w-full mt-2 p-3"
            />

          </div>

        </div>

      </div>

      {/* Bloom's Taxonomy */}

      <div>

        <h3 className="text-xl font-semibold mb-5">
          Bloom's Taxonomy (%)
        </h3>

        <div className="grid grid-cols-3 gap-6">

          <div>

            <label>Remember</label>

            <input
              type="number"
              value={remember}
              onChange={(e) => setRemember(Number(e.target.value))}
              className="border rounded-lg w-full mt-2 p-3"
            />

          </div>

          <div>

            <label>Understand</label>

            <input
              type="number"
              value={understand}
              onChange={(e) => setUnderstand(Number(e.target.value))}
              className="border rounded-lg w-full mt-2 p-3"
            />

          </div>

          <div>

            <label>Apply</label>

            <input
              type="number"
              value={apply}
              onChange={(e) => setApply(Number(e.target.value))}
              className="border rounded-lg w-full mt-2 p-3"
            />

          </div>

          <div>

            <label>Analyze</label>

            <input
              type="number"
              value={analyze}
              onChange={(e) => setAnalyze(Number(e.target.value))}
              className="border rounded-lg w-full mt-2 p-3"
            />

          </div>

          <div>

            <label>Evaluate</label>

            <input
              type="number"
              value={evaluate}
              onChange={(e) => setEvaluate(Number(e.target.value))}
              className="border rounded-lg w-full mt-2 p-3"
            />

          </div>

          <div>

            <label>Create</label>

            <input
              type="number"
              value={create}
              onChange={(e) => setCreate(Number(e.target.value))}
              className="border rounded-lg w-full mt-2 p-3"
            />

          </div>

        </div>

      </div>
            {/* Blueprint Summary */}

      <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">

        <h3 className="text-xl font-semibold mb-4">
          Blueprint Summary
        </h3>

        <div className="grid grid-cols-2 gap-6">

          <div>

            <p className="text-gray-500">Blueprint Name</p>
            <p className="font-semibold">{name || "-"}</p>

          </div>

          <div>

            <p className="text-gray-500">Board</p>
            <p className="font-semibold">{board}</p>

          </div>

          <div>

            <p className="text-gray-500">Grade</p>
            <p className="font-semibold">{grade}</p>

          </div>

          <div>

            <p className="text-gray-500">Subject</p>
            <p className="font-semibold">
              {subject || "-"}
            </p>

          </div>

          <div>

            <p className="text-gray-500">Chapter</p>
            <p className="font-semibold">
              {chapter || "-"}
            </p>

          </div>

          <div>

            <p className="text-gray-500">Total Marks</p>
            <p className="font-semibold">
              {totalMarks}
            </p>

          </div>

        </div>

        <hr className="my-6" />

        <div className="grid grid-cols-2 gap-6">

          <div>

            <h4 className="font-semibold mb-2">
              Question Distribution
            </h4>

            <ul className="space-y-1 text-sm text-gray-700">
              <li>MCQ: {mcq}</li>
              <li>Short Answer: {shortAnswer}</li>
              <li>Long Answer: {longAnswer}</li>
              <li>Case Study: {caseStudy}</li>
            </ul>

          </div>

          <div>

            <h4 className="font-semibold mb-2">
              Difficulty
            </h4>

            <ul className="space-y-1 text-sm text-gray-700">
              <li>Easy: {easy}%</li>
              <li>Medium: {medium}%</li>
              <li>Hard: {hard}%</li>
            </ul>

          </div>

        </div>

      </div>

    </div>

  );

}