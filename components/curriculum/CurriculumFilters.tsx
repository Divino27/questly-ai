"use client";

import Card from "../ui/Card";
import SearchBox from "../ui/SearchBox";
import Select from "../ui/Select";
import Input from "../ui/Input";

interface CurriculumFiltersProps {
  search: string;
  setSearch: (value: string) => void;

  board: string;
  setBoard: (value: string) => void;

  grade: string;
  setGrade: (value: string) => void;

  subject: string;
  setSubject: (value: string) => void;
}

export default function CurriculumFilters({
  search,
  setSearch,
  board,
  setBoard,
  grade,
  setGrade,
  subject,
  setSubject,
}: CurriculumFiltersProps) {
  return (
    <Card>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

        <SearchBox
          value={search}
          onChange={setSearch}
          placeholder="Search curriculum..."
        />

        <Select
          value={board}
          onChange={(e) => setBoard(e.target.value)}
          placeholder="All Boards"
          options={[
            { label: "CBSE", value: "CBSE" },
            { label: "ICSE", value: "ICSE" },
            { label: "NIOS", value: "NIOS" },
          ]}
        />

        <Select
          value={grade}
          onChange={(e) => setGrade(e.target.value)}
          placeholder="All Grades"
          options={Array.from({ length: 12 }, (_, i) => ({
            label: `Grade ${i + 1}`,
            value: String(i + 1),
          }))}
        />

        <Input
          placeholder="Subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        />

      </div>

    </Card>
  );
}