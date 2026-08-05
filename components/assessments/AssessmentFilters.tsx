"use client";

import Card from "../ui/Card";
import SearchBox from "../ui/SearchBox";
import Select from "../ui/Select";

interface AssessmentFiltersProps {
  search: string;
  setSearch: (value: string) => void;

  board: string;
  setBoard: (value: string) => void;

  grade: string;
  setGrade: (value: string) => void;

  status: string;
  setStatus: (value: string) => void;

  assessmentType: string;
  setAssessmentType: (value: string) => void;
}

export default function AssessmentFilters({
  search,
  setSearch,
  board,
  setBoard,
  grade,
  setGrade,
  status,
  setStatus,
  assessmentType,
  setAssessmentType,
}: AssessmentFiltersProps) {
  return (
    <Card>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">

        <SearchBox
          value={search}
          onChange={setSearch}
          placeholder="Search assessments..."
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

        <Select
          value={assessmentType}
          onChange={(e) => setAssessmentType(e.target.value)}
          placeholder="Assessment Type"
          options={[
            { label: "Worksheet", value: "Worksheet" },
            { label: "Class Test", value: "Class Test" },
            { label: "Unit Test", value: "Unit Test" },
            { label: "Mid Term", value: "Mid Term" },
            { label: "Final Exam", value: "Final Exam" },
          ]}
        />

        <Select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          placeholder="Status"
          options={[
            { label: "Draft", value: "Draft" },
            { label: "Published", value: "Published" },
          ]}
        />

      </div>

    </Card>
  );
}