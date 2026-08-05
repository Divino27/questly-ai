"use client";

import { Assessment } from "../../types/assessment";

import Card from "../ui/Card";
import Badge from "../ui/Badge";
import Button from "../ui/Button";

interface AssessmentTableProps {
  assessments: Assessment[];
  onEdit: (assessment: Assessment) => void;
  onDelete: (id: string) => void;
}

export default function AssessmentTable({
  assessments,
  onEdit,
  onDelete,
}: AssessmentTableProps) {
  return (
    <Card>
      <h2 className="text-2xl font-bold mb-6">
        Assessments
      </h2>

      <div className="overflow-x-auto">
        <table className="w-full">

          <thead className="bg-blue-600 text-white">
            <tr>
              <th className="p-3 text-left">Assessment</th>
              <th className="p-3 text-left">Board</th>
              <th className="p-3 text-left">Grade</th>
              <th className="p-3 text-left">Subject</th>
              <th className="p-3 text-left">Type</th>
              <th className="p-3 text-left">Marks</th>
              <th className="p-3 text-left">Duration</th>
              <th className="p-3 text-left">Exam Date</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Actions</th>
            </tr>
          </thead>

          <tbody>

            {assessments.length > 0 ? (

              assessments.map((assessment) => (

                <tr
                  key={assessment.id}
                  className="border-b hover:bg-gray-50"
                >

                  <td className="p-3 font-medium">
                    {assessment.assessment_name}
                  </td>

                  <td className="p-3">
                    <Badge variant="primary">
                      {assessment.board}
                    </Badge>
                  </td>

                  <td className="p-3">
                    Grade {assessment.grade}
                  </td>

                  <td className="p-3">
                    {assessment.subject}
                  </td>

                  <td className="p-3">
                    {assessment.assessment_type}
                  </td>

                  <td className="p-3">
                    {assessment.total_marks}
                  </td>

                  <td className="p-3">
                    {assessment.duration} min
                  </td>

                  <td className="p-3">
                    {assessment.exam_date}
                  </td>

                  <td className="p-3">
                    <Badge
                      variant={
                        assessment.status === "Published"
                          ? "success"
                          : "warning"
                      }
                    >
                      {assessment.status}
                    </Badge>
                  </td>

                  <td className="p-3">

                    <div className="flex gap-2">

                      <Button
                        size="sm"
                        variant="warning"
                        onClick={() => onEdit(assessment)}
                      >
                        Edit
                      </Button>

                      <Button
                        size="sm"
                        variant="danger"
                        onClick={() =>
                          assessment.id &&
                          onDelete(assessment.id)
                        }
                      >
                        Delete
                      </Button>

                    </div>

                  </td>

                </tr>

              ))

            ) : (

              <tr>

                <td
                  colSpan={10}
                  className="text-center py-10 text-gray-500"
                >
                  No assessments found.
                </td>

              </tr>

            )}

          </tbody>

        </table>
      </div>
    </Card>
  );
}