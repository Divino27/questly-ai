"use client";

import { useState } from "react";

import AssessmentTable from "../../../components/assessments/AssessmentTable";
import { Assessment } from "../../../types/assessment";

export default function AssessmentsPage() {
  const [assessments] = useState<Assessment[]>([]);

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

      <AssessmentTable
        assessments={assessments}
        onEdit={(assessment) => console.log("Edit", assessment)}
        onDelete={(id) => console.log("Delete", id)}
      />

    </div>
  );
}