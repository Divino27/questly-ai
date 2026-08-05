"use client";

import { Curriculum } from "../../types/curriculum";

import Card from "../ui/Card";
import Badge from "../ui/Badge";
import Button from "../ui/Button";

interface CurriculumTableProps {
  curriculum: Curriculum[];
  onEdit: (item: Curriculum) => void;
  onDelete: (id: string) => void;
}

export default function CurriculumTable({
  curriculum,
  onEdit,
  onDelete,
}: CurriculumTableProps) {
  return (
    <Card>
      <h2 className="text-2xl font-bold mb-6">
        Curriculum Records
      </h2>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-blue-600 text-white">
            <tr>
              <th className="p-3 text-left">Board</th>
              <th className="p-3 text-left">Grade</th>
              <th className="p-3 text-left">Subject</th>
              <th className="p-3 text-left">Chapter</th>
              <th className="p-3 text-left">Topic</th>
              <th className="p-3 text-left">Bloom</th>
              <th className="p-3 text-left">Difficulty</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Actions</th>
            </tr>
          </thead>

          <tbody>
            {curriculum.length > 0 ? (
              curriculum.map((item) => (
                <tr
                  key={item.id}
                  className="border-b hover:bg-gray-50"
                >
                  <td className="p-3">
                    <Badge variant="primary">
                      {item.board}
                    </Badge>
                  </td>

                  <td className="p-3">
                    {item.grade}
                  </td>

                  <td className="p-3">
                    {item.subject}
                  </td>

                  <td className="p-3">
                    {item.chapter}
                  </td>

                  <td className="p-3">
                    {item.topic}
                  </td>

                  <td className="p-3">
                    {item.bloom_level}
                  </td>

                  <td className="p-3">
                    <Badge
                      variant={
                        item.difficulty === "Easy"
                          ? "success"
                          : item.difficulty === "Medium"
                          ? "warning"
                          : "danger"
                      }
                    >
                      {item.difficulty}
                    </Badge>
                  </td>

                  <td className="p-3">
                    <Badge
                      variant={
                        item.status === "Active"
                          ? "success"
                          : "danger"
                      }
                    >
                      {item.status}
                    </Badge>
                  </td>

                  <td className="p-3">
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="warning"
                        onClick={() => onEdit(item)}
                      >
                        Edit
                      </Button>

                      <Button
                        size="sm"
                        variant="danger"
                        onClick={() =>
                          item.id && onDelete(item.id)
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
                  colSpan={9}
                  className="py-12 text-center text-gray-500"
                >
                  No curriculum records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </Card>
  );
}