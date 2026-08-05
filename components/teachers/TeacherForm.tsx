"use client";

import { Teacher } from "../../types/teacher";

import Input from "../ui/Input";
import Select from "../ui/Select";
import Button from "../ui/Button";
import Card from "../ui/Card";

interface TeacherFormProps {
  teacher: Teacher;
  setTeacher: React.Dispatch<React.SetStateAction<Teacher>>;
  onSave: () => void;
  loading: boolean;
}

export default function TeacherForm({
  teacher,
  setTeacher,
  onSave,
  loading,
}: TeacherFormProps) {
  return (
    <Card title="Teacher Details">

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

        <Input
          label="Employee ID"
          required
          value={teacher.employee_id}
          onChange={(e) =>
            setTeacher({
              ...teacher,
              employee_id: e.target.value,
            })
          }
        />

        <Input
          label="Full Name"
          required
          value={teacher.full_name}
          onChange={(e) =>
            setTeacher({
              ...teacher,
              full_name: e.target.value,
            })
          }
        />

        <Input
          label="Email"
          type="email"
          required
          value={teacher.email}
          onChange={(e) =>
            setTeacher({
              ...teacher,
              email: e.target.value,
            })
          }
        />

        <Input
          label="Phone"
          value={teacher.phone}
          onChange={(e) =>
            setTeacher({
              ...teacher,
              phone: e.target.value,
            })
          }
        />

        <Input
          label="Department"
          value={teacher.department}
          onChange={(e) =>
            setTeacher({
              ...teacher,
              department: e.target.value,
            })
          }
        />

        <Input
          label="Subject"
          value={teacher.subject}
          onChange={(e) =>
            setTeacher({
              ...teacher,
              subject: e.target.value,
            })
          }
        />

        <Input
          label="Qualification"
          value={teacher.qualification}
          onChange={(e) =>
            setTeacher({
              ...teacher,
              qualification: e.target.value,
            })
          }
        />

        <Input
          label="Experience (Years)"
          type="number"
          value={teacher.experience}
          onChange={(e) =>
            setTeacher({
              ...teacher,
              experience: Number(e.target.value),
            })
          }
        />

        <Input
          label="Joining Date"
          type="date"
          value={teacher.joining_date}
          onChange={(e) =>
            setTeacher({
              ...teacher,
              joining_date: e.target.value,
            })
          }
        />

        <Select
          label="Status"
          value={teacher.status}
          onChange={(e) =>
            setTeacher({
              ...teacher,
              status: e.target.value as "Active" | "Inactive",
            })
          }
          options={[
            {
              label: "Active",
              value: "Active",
            },
            {
              label: "Inactive",
              value: "Inactive",
            },
          ]}
        />

      </div>

      <div className="mt-8 flex justify-end">

        <Button
          onClick={onSave}
          disabled={loading}
        >
          {loading ? "Saving..." : "Save Teacher"}
        </Button>

      </div>

    </Card>
  );
}