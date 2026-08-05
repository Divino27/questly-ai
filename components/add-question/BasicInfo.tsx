interface BasicInfoProps {
  board: string;
  setBoard: (value: string) => void;

  grade: number;
  setGrade: (value: number) => void;

  subject: string;
  setSubject: (value: string) => void;

  chapter: string;
  setChapter: (value: string) => void;

  topic: string;
  setTopic: (value: string) => void;

  questionType: string;
  setQuestionType: (value: string) => void;

  marks: number;
  setMarks: (value: number) => void;

  difficulty: string;
  setDifficulty: (value: string) => void;

  bloomLevel: string;
  setBloomLevel: (value: string) => void;
}

export default function BasicInfo({
  board,
  setBoard,
  grade,
  setGrade,
  subject,
  setSubject,
  chapter,
  setChapter,
  topic,
  setTopic,
  questionType,
  setQuestionType,
  marks,
  setMarks,
  difficulty,
  setDifficulty,
  bloomLevel,
  setBloomLevel,
}: BasicInfoProps) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-8 space-y-6">

      <div className="grid grid-cols-2 gap-6">

        <div>
          <label className="block font-medium mb-2">Board</label>

          <select
            value={board}
            onChange={(e) => setBoard(e.target.value)}
            className="w-full border rounded-lg p-3"
          >
            <option>CBSE</option>
            <option>ICSE</option>
            <option>NIOS</option>
          </select>
        </div>

        <div>
          <label className="block font-medium mb-2">Grade</label>

          <select
            value={grade}
            onChange={(e) => setGrade(Number(e.target.value))}
            className="w-full border rounded-lg p-3"
          >
            {[6,7,8,9,10,11,12].map((g)=>(
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </div>

      </div>

      <div className="grid grid-cols-2 gap-6">

        <div>
          <label className="block font-medium mb-2">Subject</label>

          <input
            value={subject}
            onChange={(e)=>setSubject(e.target.value)}
            className="w-full border rounded-lg p-3"
            placeholder="Enter Subject"
          />
        </div>

        <div>
          <label className="block font-medium mb-2">Chapter</label>

          <input
            value={chapter}
            onChange={(e)=>setChapter(e.target.value)}
            className="w-full border rounded-lg p-3"
            placeholder="Enter Chapter"
          />
        </div>

      </div>

      <div className="grid grid-cols-2 gap-6">

        <div>
          <label className="block font-medium mb-2">Topic</label>

          <input
            value={topic}
            onChange={(e)=>setTopic(e.target.value)}
            className="w-full border rounded-lg p-3"
            placeholder="Enter Topic"
          />
        </div>

        <div>
          <label className="block font-medium mb-2">
            Question Type
          </label>

          <select
            value={questionType}
            onChange={(e)=>setQuestionType(e.target.value)}
            className="w-full border rounded-lg p-3"
          >
            <option>MCQ</option>
            <option>Short Answer</option>
            <option>Long Answer</option>
            <option>True / False</option>
            <option>Assertion & Reason</option>
          </select>
        </div>

      </div>

      <div className="grid grid-cols-3 gap-6">

        <div>

          <label className="block font-medium mb-2">
            Marks
          </label>

          <input
            type="number"
            value={marks}
            onChange={(e)=>setMarks(Number(e.target.value))}
            className="w-full border rounded-lg p-3"
          />

        </div>

        <div>

          <label className="block font-medium mb-2">
            Difficulty
          </label>

          <select
            value={difficulty}
            onChange={(e)=>setDifficulty(e.target.value)}
            className="w-full border rounded-lg p-3"
          >
            <option>Easy</option>
            <option>Medium</option>
            <option>Hard</option>
          </select>

        </div>

        <div>

          <label className="block font-medium mb-2">
            Bloom Level
          </label>

          <select
            value={bloomLevel}
            onChange={(e)=>setBloomLevel(e.target.value)}
            className="w-full border rounded-lg p-3"
          >
            <option>Remember</option>
            <option>Understand</option>
            <option>Apply</option>
            <option>Analyse</option>
            <option>Evaluate</option>
            <option>Create</option>
          </select>

        </div>

      </div>

    </div>
  );
}