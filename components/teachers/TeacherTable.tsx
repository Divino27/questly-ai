"use client";

import { Teacher } from "../../types/teacher";

import Card from "../ui/Card";
import Button from "../ui/Button";
import Badge from "../ui/Badge";

interface TeacherTableProps {
  teachers: Teacher[];
  onEdit: (teacher: Teacher) => void;
  onDelete: (id: string) => void;
}

export default function TeacherTable({
  teachers,
  onEdit,
  onDelete,
}: TeacherTableProps) {
  return (
    <Card title={`Teachers (${teachers.length})`}>

      <div className="overflow-x-auto">

        <table className="min-w-full">

          <thead className="bg-slate-800 text-white">

            <tr>
              <th className="px-4 py-3 text-left">Employee ID</th>
              <th className="px-4 py-3 text-left">Teacher</th>
              <th className="px-4 py-3 text-left">Department</th>
              <th className="px-4 py-3 text-left">Subject</th>
              <th className="px-4 py-3 text-left">Experience</th>
              <th className="px-4 py-3 text-left">Status</th>
              <th className="px-4 py-3 text-center">Actions</th>
            </tr>

          </thead>

          <tbody>

            {teachers.length === 0 ? (

              <tr>

                <td
                  colSpan={7}
                  className="py-10 text-center text-gray-500"
                >
                  No teachers found.
                </td>

              </tr>

            ) : (

              teachers.map((teacher) => (

                <tr
                  key={teacher.id}
                  className="border-b hover:bg-gray-50"
                >

                  <td className="px-4 py-3">
                    {teacher.employee_id}
                  </td>

                  <td className="px-4 py-3">

                    <div className="font-semibold">
                      {teacher.full_name}
                    </div>

                    <div className="text-sm text-gray-500">
                      {teacher.email}
                    </div>

                  </td>

                  <td className="px-4 py-3">
                    {teacher.department}
                  </td>

                  <td className="px-4 py-3">
                    {teacher.subject}
                  </td>

                  <td className="px-4 py-3">
                    {teacher.experience} Years
                  </td>

                  <td className="px-4 py-3">

                    <Badge
                      variant={
                        teacher.status === "Active"
                          ? "success"
                          : "danger"
                      }
                    >
                      {teacher.status}
                    </Badge>

                  </td>

                  <td className="px-4 py-3">

                    <div className="flex justify-center gap-2">

                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => onEdit(teacher)}
                      >
                        Edit
                      </Button>

                      <Button
                        size="sm"
                        variant="danger"
                        onClick={() => onDelete(teacher.id!)}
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