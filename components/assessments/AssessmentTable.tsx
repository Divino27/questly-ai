"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import {
  getAssessments,
  deleteAssessment,
} from "../../services/assessmentService";

export default function AssessmentTable() {
  const router = useRouter();

  const [assessments, setAssessments] = useState<any[]>([]);
  const [filteredAssessments, setFilteredAssessments] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAssessments();
  }, []);

  useEffect(() => {
    const filtered = assessments.filter((a) =>
      a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.subject.toLowerCase().includes(search.toLowerCase()) ||
      a.board.toLowerCase().includes(search.toLowerCase())
    );

    setFilteredAssessments(filtered);
  }, [search, assessments]);

  async function loadAssessments() {
    try {
      setLoading(true);

      const data = await getAssessments();

      setAssessments(data || []);
      setFilteredAssessments(data || []);
    } catch (err) {
      console.error(err);
    }

    setLoading(false);
  }

  async function handleDelete(id: number) {
    const confirmDelete = confirm(
      "Are you sure you want to delete this assessment?"
    );

    if (!confirmDelete) return;

    try {
      await deleteAssessment(id);

      loadAssessments();
    } catch (err) {
      console.error(err);
      alert("Failed to delete assessment.");
    }
  }

  const totalAssessments = assessments.length;

  const totalDuration = assessments.reduce(
    (sum, item) => sum + (item.duration || 0),
    0
  );

  const totalMarks = assessments.reduce(
    (sum, item) => sum + (item.total_marks || 0),
    0
  );

  return (
    <div className="space-y-6">

      {/* Statistics */}

      <div className="grid grid-cols-3 gap-5">

        <div className="bg-blue-600 rounded-xl text-white p-6">
          <h3 className="text-sm">Assessments</h3>

          <p className="text-3xl font-bold mt-2">
            {totalAssessments}
          </p>
        </div>

        <div className="bg-green-600 rounded-xl text-white p-6">
          <h3 className="text-sm">Total Marks</h3>

          <p className="text-3xl font-bold mt-2">
            {totalMarks}
          </p>
        </div>

        <div className="bg-purple-600 rounded-xl text-white p-6">
          <h3 className="text-sm">Duration (mins)</h3>

          <p className="text-3xl font-bold mt-2">
            {totalDuration}
          </p>
        </div>

      </div>

      {/* Table */}

      <div className="bg-white rounded-xl shadow">

        <div className="flex justify-between items-center p-6">

          <h2 className="text-2xl font-bold">
            Assessments
          </h2>

          <div className="flex gap-3">

            <input
              type="text"
              placeholder="Search assessment..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border rounded-lg px-4 py-2 w-72"
            />

            <button
              onClick={() => router.push("/create-assessment")}
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
            >
              + Create
            </button>

          </div>

        </div>

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead className="bg-blue-600 text-white">

              <tr>

                <th className="p-3 text-left">Title</th>

                <th className="p-3 text-left">Board</th>

                <th className="p-3 text-left">Grade</th>

                <th className="p-3 text-left">Subject</th>

                <th className="p-3 text-left">Marks</th>

                <th className="p-3 text-left">Duration</th>

                <th className="p-3 text-center">Actions</th>

              </tr>

            </thead>

            <tbody>

              {loading ? (

                <tr>

                  <td
                    colSpan={7}
                    className="text-center py-10"
                  >
                    Loading...
                  </td>

                </tr>

              ) : filteredAssessments.length === 0 ? (

                <tr>

                  <td
                    colSpan={7}
                    className="text-center py-10 text-gray-500"
                  >
                    No assessments found.
                  </td>

                </tr>

              ) : (

                filteredAssessments.map((assessment) => (

                  <tr
                    key={assessment.id}
                    className="border-b hover:bg-gray-50"
                  >

                    <td className="p-3 font-medium">
                      {assessment.title}
                    </td>

                    <td className="p-3">
                      {assessment.board}
                    </td>

                    <td className="p-3">
                      {assessment.grade}
                    </td>

                    <td className="p-3">
                      {assessment.subject}
                    </td>

                    <td className="p-3">
                      {assessment.total_marks}
                    </td>

                    <td className="p-3">
                      {assessment.duration} mins
                    </td>

                    <td className="p-3">

                      <div className="flex justify-center gap-2">

                        <button
                          onClick={() =>
                            router.push(
                              `/create-assessment?id=${assessment.id}`
                            )
                          }
                          className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() =>
                            handleDelete(assessment.id)
                          }
                          className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
                        >
                          Delete
                        </button>

                      </div>

                    </td>

                  </tr>

                ))

              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}