"use client";

import SearchBox from "../ui/SearchBox";
import Card from "../ui/Card";

interface TeacherFiltersProps {
  search: string;
  setSearch: (value: string) => void;
}

export default function TeacherFilters({
  search,
  setSearch,
}: TeacherFiltersProps) {
  return (
    <Card>

      <SearchBox
        value={search}
        onChange={setSearch}
        placeholder="Search teachers..."
      />

    </Card>
  );
}