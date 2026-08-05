"use client";

import Link from "next/link";

interface Blueprint {
  id: number;
  name: string;
  board: string;
  grade: number;
  subject: string;
  total_marks: number;
}

interface Props {
  blueprints: Blueprint[];
  onDelete: (id: number) => void;
  onDuplicate: (id: number) => void;
}

export default function BlueprintTable({
  blueprints,
  onDelete,
  onDuplicate,
}: Props) {

  return (

    <div className="bg-white rounded-xl shadow p-6">

      <div className="flex justify-between items-center mb-6">

        <h2 className="text-2xl font-bold">

          Saved Blueprints

        </h2>

        <input
          placeholder="Search Blueprint..."
          className="border rounded-lg px-4 py-2 w-72"
        />

      </div>

      <div className="overflow-x-auto">

        <table className="w-full">

          <thead className="bg-blue-600 text-white">

            <tr>

              <th className="text-left p-3">
                Blueprint
              </th>

              <th className="text-left p-3">
                Board
              </th>

              <th className="text-left p-3">
                Grade
              </th>

              <th className="text-left p-3">
                Subject
              </th>

              <th className="text-left p-3">
                Marks
              </th>

              <th className="text-center p-3">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

            {blueprints.length === 0 ? (

              <tr>

                <td
                  colSpan={6}
                  className="text-center py-10 text-gray-500"
                >

                  No Blueprints Found

                </td>

              </tr>

            ) : (              blueprints.map((bp) => (

                <tr
                  key={bp.id}
                  className="border-b hover:bg-gray-50"
                >

                  <td className="p-3 font-medium">
                    {bp.name}
                  </td>

                  <td className="p-3">
                    {bp.board}
                  </td>

                  <td className="p-3">
                    {bp.grade}
                  </td>

                  <td className="p-3">
                    {bp.subject}
                  </td>

                  <td className="p-3 font-semibold text-blue-600">
                    {bp.total_marks}
                  </td>

                  <td className="p-3">

                    <div className="flex justify-center gap-2">

                      <Link
                        href={`/blueprints?id=${bp.id}`}
                        className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-2 rounded"
                      >
                        ✏️ Edit
                      </Link>

                      <button
                        onClick={() => onDuplicate(bp.id)}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-2 rounded"
                      >
                        📄 Duplicate
                      </button>

                      <button
                        onClick={() => onDelete(bp.id)}
                        className="bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded"
                      >
                        🗑 Delete
                      </button>

                      <Link
                        href={`/generate-paper?blueprint=${bp.id}`}
                        className="bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded"
                      >
                        🚀 Use
                      </Link>

                    </div>

                  </td>

                </tr>

              ))
                          )}

          </tbody>

        </table>

      </div>

      {/* Footer */}

      <div className="mt-6 flex justify-between items-center border-t pt-4">

        <div className="text-gray-600">

          Total Blueprints:
          <span className="font-bold ml-2">
            {blueprints.length}
          </span>

        </div>

        <div className="text-sm text-gray-500">

          Questly AI Blueprint Manager

        </div>

      </div>

    </div>

  );

}
            