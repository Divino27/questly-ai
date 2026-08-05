"use client";

import { Assessment } from "../../types/assessment";

import Card from "../ui/Card";
import Input from "../ui/Input";
import Select from "../ui/Select";
import Button from "../ui/Button";

interface AssessmentFormProps {
  assessment: Assessment;
  setAssessment: React.Dispatch<React.SetStateAction<Assessment>>;
  onSave: () => void;
  loading: boolean;
}

export default function AssessmentForm({
  assessment,
  setAssessment,
  onSave,
  loading,
}: AssessmentFormProps) {
  return (
    <Card>

      <h2 className="text-2xl font-bold mb-6">
        Assessment Details
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

        <Input
          label="Assessment Name"
          required
          value={assessment.assessment_name}
          onChange={(e) =>
            setAssessment({
              ...assessment,
              assessment_name: e.target.value,
            })
          }
        />

        <Select
          label="Board"
          value={assessment.board}
          options={[
            { label: "CBSE", value: "CBSE" },
            { label: "ICSE", value: "ICSE" },
            { label: "NIOS", value: "NIOS" },
          ]}
          onChange={(e) =>
            setAssessment({
              ...assessment,
              board: e.target.value as Assessment["board"],
            })
          }
        />

        <Input
          label="Grade"
          type="number"
          value={assessment.grade}
          onChange={(e) =>
            setAssessment({
              ...assessment,
              grade: Number(e.target.value),
            })
          }
        />

        <Input
          label="Subject"
          value={assessment.subject}
          onChange={(e) =>
            setAssessment({
              ...assessment,
              subject: e.target.value,
            })
          }
        />

        <Input
          label="Chapter"
          value={assessment.chapter}
          onChange={(e) =>
            setAssessment({
              ...assessment,
              chapter: e.target.value,
            })
          }
        />

        <Select
          label="Assessment Type"
          value={assessment.assessment_type}
          options={[
            { label: "Worksheet", value: "Worksheet" },
            { label: "Class Test", value: "Class Test" },
            { label: "Unit Test", value: "Unit Test" },
            { label: "Mid Term", value: "Mid Term" },
            { label: "Final Exam", value: "Final Exam" },
          ]}
          onChange={(e) =>
            setAssessment({
              ...assessment,
              assessment_type: e.target.value as Assessment["assessment_type"],
            })
          }
        />

        <Input
          label="Total Marks"
          type="number"
          value={assessment.total_marks}
          onChange={(e) =>
            setAssessment({
              ...assessment,
              total_marks: Number(e.target.value),
            })
          }
        />

        <Input
          label="Duration (Minutes)"
          type="number"
          value={assessment.duration}
          onChange={(e) =>
            setAssessment({
              ...assessment,
              duration: Number(e.target.value),
            })
          }
        />

        <Input
          label="Exam Date"
          type="date"
          value={assessment.exam_date}
          onChange={(e) =>
            setAssessment({
              ...assessment,
              exam_date: e.target.value,
            })
          }
        />

        <div className="md:col-span-2">

          <Input
            label="Instructions"
            value={assessment.instructions}
            onChange={(e) =>
              setAssessment({
                ...assessment,
                instructions: e.target.value,
              })
            }
          />

        </div>

        <Select
          label="Status"
          value={assessment.status}
          options={[
            { label: "Draft", value: "Draft" },
            { label: "Published", value: "Published" },
          ]}
          onChange={(e) =>
            setAssessment({
              ...assessment,
              status: e.target.value as Assessment["status"],
            })
          }
        />

      </div>

      <div className="mt-8 flex justify-end">

        <Button
          loading={loading}
          onClick={onSave}
        >
          Save Assessment
        </Button>

      </div>

    </Card>
  );
}