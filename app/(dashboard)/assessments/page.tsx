"use client";

import AssessmentTable from "../../../components/assessments/AssessmentTable";

export default function AssessmentsPage() {
  return (
    <div className="space-y-6">

      <div className="flex justify-between items-center">

        <div>

          <h1 className="text-3xl font-bold text-gray-800">
            Assessments
          </h1>

          <p className="text-gray-500 mt-1">
            Create, manage and organize your assessments.
          </p>

        </div>

      </div>

      <AssessmentTable />

    </div>
  );
}