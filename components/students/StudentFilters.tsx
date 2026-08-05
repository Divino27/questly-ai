"use client";

interface StudentFiltersProps {
  search: string;
  setSearch: (value: string) => void;

  board: string;
  setBoard: (value: string) => void;

  grade: string;
  setGrade: (value: string) => void;
}

export default function StudentFilters({
  search,
  setSearch,
  board,
  setBoard,
  grade,
  setGrade,
}: StudentFiltersProps) {
  return (
    <div className="bg-white rounded-xl shadow p-6 mb-6">

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        <input
          placeholder="Search students..."
          className="border rounded-lg p-3"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="border rounded-lg p-3"
          value={board}
          onChange={(e) => setBoard(e.target.value)}
        >
          <option value="">All Boards</option>
          <option value="CBSE">CBSE</option>
          <option value="ICSE">ICSE</option>
          <option value="NIOS">NIOS</option>
        </select>

        <select
          className="border rounded-lg p-3"
          value={grade}
          onChange={(e) => setGrade(e.target.value)}
        >
          <option value="">All Grades</option>

          {Array.from({ length: 12 }, (_, i) => (
            <option key={i + 1} value={String(i + 1)}>
              Grade {i + 1}
            </option>
          ))}

        </select>

      </div>

    </div>
  );
}