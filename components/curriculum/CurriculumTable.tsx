"use client";

import { Curriculum } from "../../types/curriculum";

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
    <div className="bg-white rounded-xl shadow p-6">

      <h2 className="text-2xl font-bold mb-6">
        Curriculum List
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
                  <td className="p-3">{item.board}</td>
                  <td className="p-3">{item.grade}</td>
                  <td className="p-3">{item.subject}</td>
                  <td className="p-3">{item.chapter}</td>
                  <td className="p-3">{item.topic}</td>
                  <td className="p-3">{item.bloom_level}</td>

                  <td className="p-3">
                    <div className="flex gap-2">

                      <button
                        onClick={() => onEdit(item)}
                        className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => onDelete(item.id!)}
                        className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
                      >
                        Delete
                      </button>

                    </div>
                  </td>

                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={7}
                  className="text-center py-8 text-gray-500"
                >
                  No curriculum found.
                </td>
              </tr>
            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}