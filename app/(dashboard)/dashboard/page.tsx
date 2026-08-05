"use client";

import Link from "next/link";

export default function DashboardPage() {
  return (
    <div className="space-y-8">

      {/* Header */}

      <div>
        <h1 className="text-4xl font-bold text-gray-800">
          Dashboard
        </h1>

        <p className="text-gray-500 mt-2">
          Welcome back! Here's an overview of Questly AI.
        </p>
      </div>

      {/* Statistics */}

      <div className="grid grid-cols-4 gap-6">

        <div className="bg-blue-600 text-white rounded-xl p-6 shadow">
          <p className="text-sm">Questions</p>
          <h2 className="text-4xl font-bold mt-2">1,248</h2>
        </div>

        <div className="bg-green-600 text-white rounded-xl p-6 shadow">
          <p className="text-sm">Assessments</p>
          <h2 className="text-4xl font-bold mt-2">84</h2>
        </div>

        <div className="bg-purple-600 text-white rounded-xl p-6 shadow">
          <p className="text-sm">Students</p>
          <h2 className="text-4xl font-bold mt-2">3,240</h2>
        </div>

        <div className="bg-orange-500 text-white rounded-xl p-6 shadow">
          <p className="text-sm">Teachers</p>
          <h2 className="text-4xl font-bold mt-2">28</h2>
        </div>

      </div>

      {/* Quick Actions */}

      <div className="bg-white rounded-xl shadow p-6">

        <h2 className="text-2xl font-bold mb-5">
          Quick Actions
        </h2>

        <div className="flex flex-wrap gap-4">

          <Link
            href="/add-question"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
          >
            ➕ Add Question
          </Link>

          <Link
            href="/question-bank"
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg"
          >
            📚 Question Bank
          </Link>

          <Link
            href="/create-assessment"
            className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg"
          >
            📝 Create Assessment
          </Link>

          <Link
            href="/analytics"
            className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg"
          >
            📊 Analytics
          </Link>

        </div>

      </div>

      {/* Recent Activity */}

      <div className="grid grid-cols-2 gap-6">

        <div className="bg-white rounded-xl shadow p-6">

          <h2 className="text-xl font-bold mb-4">
            Recent Questions
          </h2>

          <ul className="space-y-3">

            <li className="border-b pb-2">
              What is Artificial Intelligence?
            </li>

            <li className="border-b pb-2">
              Explain Operating System.
            </li>

            <li className="border-b pb-2">
              What is RAM?
            </li>

            <li>
              Explain CPU.
            </li>

          </ul>

        </div>

        <div className="bg-white rounded-xl shadow p-6">

          <h2 className="text-xl font-bold mb-4">
            Recent Assessments
          </h2>

          <ul className="space-y-3">

            <li className="border-b pb-2">
              Grade 6 Midterm
            </li>

            <li className="border-b pb-2">
              Grade 8 Unit Test
            </li>

            <li className="border-b pb-2">
              AI Practice Test
            </li>

            <li>
              Grade 10 Revision
            </li>

          </ul>

        </div>

      </div>

    </div>
  );
}