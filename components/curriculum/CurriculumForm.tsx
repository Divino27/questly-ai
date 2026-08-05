"use client";

import { Curriculum } from "../../types/curriculum";

import Card from "../ui/Card";
import Input from "../ui/Input";
import Select from "../ui/Select";
import Button from "../ui/Button";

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
    <Card>

      <h2 className="text-2xl font-bold mb-6">
        Curriculum Details
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

        <Select
          label="Board"
          required
          value={curriculum.board}
          options={[
            { label: "CBSE", value: "CBSE" },
            { label: "ICSE", value: "ICSE" },
            { label: "NIOS", value: "NIOS" },
          ]}
          onChange={(e) =>
            setCurriculum({
              ...curriculum,
              board: e.target.value as Curriculum["board"],
            })
          }
        />

        <Input
          label="Grade"
          type="number"
          required
          value={curriculum.grade}
          onChange={(e) =>
            setCurriculum({
              ...curriculum,
              grade: Number(e.target.value),
            })
          }
        />

        <Input
          label="Subject"
          required
          value={curriculum.subject}
          onChange={(e) =>
            setCurriculum({
              ...curriculum,
              subject: e.target.value,
            })
          }
        />

        <Input
          label="Term"
          value={curriculum.term}
          onChange={(e) =>
            setCurriculum({
              ...curriculum,
              term: e.target.value,
            })
          }
        />

        <Input
          label="Unit"
          value={curriculum.unit}
          onChange={(e) =>
            setCurriculum({
              ...curriculum,
              unit: e.target.value,
            })
          }
        />

        <Input
          label="Chapter"
          value={curriculum.chapter}
          onChange={(e) =>
            setCurriculum({
              ...curriculum,
              chapter: e.target.value,
            })
          }
        />

        <Input
          label="Topic"
          value={curriculum.topic}
          onChange={(e) =>
            setCurriculum({
              ...curriculum,
              topic: e.target.value,
            })
          }
        />

        <Input
          label="Learning Outcome"
          value={curriculum.learning_outcome}
          onChange={(e) =>
            setCurriculum({
              ...curriculum,
              learning_outcome: e.target.value,
            })
          }
        />

        <Select
          label="Bloom Level"
          value={curriculum.bloom_level}
          options={[
            { label: "Remember", value: "Remember" },
            { label: "Understand", value: "Understand" },
            { label: "Apply", value: "Apply" },
            { label: "Analyze", value: "Analyze" },
            { label: "Evaluate", value: "Evaluate" },
            { label: "Create", value: "Create" },
          ]}
          onChange={(e) =>
            setCurriculum({
              ...curriculum,
              bloom_level: e.target.value as Curriculum["bloom_level"],
            })
          }
        />

        <Select
          label="Difficulty"
          value={curriculum.difficulty}
          options={[
            { label: "Easy", value: "Easy" },
            { label: "Medium", value: "Medium" },
            { label: "Hard", value: "Hard" },
          ]}
          onChange={(e) =>
            setCurriculum({
              ...curriculum,
              difficulty: e.target.value as Curriculum["difficulty"],
            })
          }
        />

        <Input
          label="Competency"
          value={curriculum.competency}
          onChange={(e) =>
            setCurriculum({
              ...curriculum,
              competency: e.target.value,
            })
          }
        />

        <Input
          label="Teaching Hours"
          type="number"
          value={curriculum.hours}
          onChange={(e) =>
            setCurriculum({
              ...curriculum,
              hours: Number(e.target.value),
            })
          }
        />

        <Select
          label="Status"
          value={curriculum.status}
          options={[
            { label: "Active", value: "Active" },
            { label: "Inactive", value: "Inactive" },
          ]}
          onChange={(e) =>
            setCurriculum({
              ...curriculum,
              status: e.target.value as Curriculum["status"],
            })
          }
        />

      </div>

      <div className="mt-8 flex justify-end">

        <Button
          loading={loading}
          onClick={onSave}
        >
          Save Curriculum
        </Button>

      </div>

    </Card>
  );
}