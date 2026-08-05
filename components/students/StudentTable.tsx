"use client";

import { Student } from "../../types/student";

import Card from "../ui/Card";
import Button from "../ui/Button";
import Badge from "../ui/Badge";

interface StudentTableProps {
  students: Student[];
  onEdit: (student: Student) => void;
  onDelete: (id: string) => void;
}

export default function StudentTable({
  students,
  onEdit,
  onDelete,
}: StudentTableProps) {
  return (
    <Card title={`Students (${students.length})`}>

      <div className="overflow-x-auto">

        <table className="w-full">

          <thead className="bg-slate-800 text-white">

            <tr>

              <th className="text-left p-4">Admission</th>
              <th className="text-left p-4">Student</th>
              <th className="text-left p-4">Board</th>
              <th className="text-left p-4">Grade</th>
              <th className="text-left p-4">Section</th>
              <th className="text-left p-4">Status</th>
              <th className="text-center p-4">Actions</th>

            </tr>

          </thead>

          <tbody>

            {students.length === 0 ? (

              <tr>

                <td
                  colSpan={7}
                  className="text-center py-12 text-gray-500"
                >
                  No students found.
                </td>

              </tr>

            ) : (

              students.map((student) => (

                <tr
                  key={student.id}
                  className="border-b hover:bg-slate-50"
                >

                  <td className="p-4">
                    {student.admission_no}
                  </td>

                  <td className="p-4 font-semibold">
                    {student.full_name}
                  </td>

                  <td className="p-4">
                    {student.board}
                  </td>

                  <td className="p-4">
                    Grade {student.grade}
                  </td>

                  <td className="p-4">
                    {student.section}
                  </td>

                  <td className="p-4">

                    <Badge
                      variant={
                        student.status === "Active"
                          ? "success"
                          : "danger"
                      }
                    >
                      {student.status}
                    </Badge>

                  </td>

                  <td className="p-4">

                    <div className="flex justify-center gap-2">

                      <Button
                        variant="secondary"
                        onClick={() => onEdit(student)}
                      >
                        Edit
                      </Button>

                      <Button
                        variant="danger"
                        onClick={() => onDelete(student.id!)}
                      >
                        Delete
                      </Button>

                    </div>

                  </td>

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>

    </Card>
  );
}