"use client";

import React from "react";

interface Column<T> {
  key: keyof T | string;
  title: string;
  render?: (row: T) => React.ReactNode;
  className?: string;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  emptyMessage?: string;
}

export default function DataTable<T>({
  columns,
  data,
  emptyMessage = "No records found.",
}: DataTableProps<T>) {
  return (
    <div className="overflow-x-auto">

      <table className="min-w-full">

        <thead className="bg-blue-600 text-white">

          <tr>

            {columns.map((column) => (

              <th
                key={String(column.key)}
                className={`text-left px-4 py-3 font-semibold ${column.className ?? ""}`}
              >
                {column.title}
              </th>

            ))}

          </tr>

        </thead>

        <tbody>

          {data.length === 0 ? (

            <tr>

              <td
                colSpan={columns.length}
                className="py-10 text-center text-gray-500"
              >
                {emptyMessage}
              </td>

            </tr>

          ) : (

            data.map((row, index) => (

              <tr
                key={index}
                className="border-b hover:bg-gray-50 transition-colors"
              >

                {columns.map((column) => (

                  <td
                    key={String(column.key)}
                    className={`px-4 py-3 ${column.className ?? ""}`}
                  >
                    {column.render
                      ? column.render(row)
                      : String(
                          row[
                            column.key as keyof T
                          ] ?? ""
                        )}
                  </td>

                ))}

              </tr>

            ))

          )}

        </tbody>

      </table>

    </div>
  );
}