"use client";

interface CurriculumFiltersProps {
  search: string;
  setSearch: (value: string) => void;
}

export default function CurriculumFilters({
  search,
  setSearch,
}: CurriculumFiltersProps) {
  return (
    <div className="bg-white rounded-xl shadow p-6">

      <input
        className="border rounded-lg w-full p-3"
        placeholder="Search curriculum..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

    </div>
  );
}