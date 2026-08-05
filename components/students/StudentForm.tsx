"use client";

import { Student } from "../../types/student";

import Input from "../ui/Input";
import Select from "../ui/Select";
import Button from "../ui/Button";
interface StudentFormProps {
  student: Student;
  setStudent: React.Dispatch<React.SetStateAction<Student>>;
  onSave: () => void;
  loading: boolean;
}

export default function StudentForm({
  student,
  setStudent,
  onSave,
  loading,
}: StudentFormProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

      <Input
        label="Admission Number"
        required
        value={student.admission_no}
        onChange={(e) =>
          setStudent({
            ...student,
            admission_no: e.target.value,
          })
        }
      />

      <Input
        label="Student Name"
        required
        value={student.full_name}
        onChange={(e) =>
          setStudent({
            ...student,
            full_name: e.target.value,
          })
        }
      />

      <Select
        label="Board"
        value={student.board}
        onChange={(e) =>
          setStudent({
            ...student,
            board: e.target.value,
          })
        }
        options={[
          { label: "CBSE", value: "CBSE" },
          { label: "ICSE", value: "ICSE" },
          { label: "NIOS", value: "NIOS" },
        ]}
      />

      <Input
        label="Grade"
        type="number"
        value={student.grade}
        onChange={(e) =>
          setStudent({
            ...student,
            grade: Number(e.target.value),
          })
        }
      />

      <Input
        label="Section"
        value={student.section}
        onChange={(e) =>
          setStudent({
            ...student,
            section: e.target.value,
          })
        }
      />

      <Select
        label="Gender"
        value={student.gender}
        onChange={(e) =>
          setStudent({
            ...student,
            gender: e.target.value,
          })
        }
        options={[
          { label: "Male", value: "Male" },
          { label: "Female", value: "Female" },
          { label: "Other", value: "Other" },
        ]}
      />

      <Input
        label="Date of Birth"
        type="date"
        value={student.dob}
        onChange={(e) =>
          setStudent({
            ...student,
            dob: e.target.value,
          })
        }
      />

      <Input
        label="Parent Name"
        value={student.parent_name}
        onChange={(e) =>
          setStudent({
            ...student,
            parent_name: e.target.value,
          })
        }
      />

      <Input
        label="Parent Phone"
        value={student.parent_phone}
        onChange={(e) =>
          setStudent({
            ...student,
            parent_phone: e.target.value,
          })
        }
      />

      <Input
        label="Email"
        type="email"
        required
        value={student.email}
        onChange={(e) =>
          setStudent({
            ...student,
            email: e.target.value,
          })
        }
      />

      <Select
        label="Status"
        value={student.status}
        onChange={(e) =>
          setStudent({
            ...student,
            status: e.target.value as "Active" | "Inactive",
          })
        }
        options={[
          { label: "Active", value: "Active" },
          { label: "Inactive", value: "Inactive" },
        ]}
      />

      <div className="md:col-span-2 flex justify-end gap-3 pt-4">

        <Button
          loading={loading}
          onClick={onSave}
        >
          {loading ? "Saving..." : "Save Student"}
        </Button>

      </div>

    </div>
  );
}
