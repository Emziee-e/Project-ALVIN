import React from "react";
import { DEPARTMENTS } from "../lib/departments";

export default function DepartmentSelect({
  value,
  onChange,
  includeAll = false,
  required = false,
  className = "w-full",
}) {
  return (
    <select
      aria-label="Department"
      value={value}
      required={required}
      onChange={(e) => onChange(e.target.value)}
      className={`bg-[#FDFBF7] border border-[#EAE5D9] hover:border-[#862334]/40 text-gray-900 text-xs font-semibold py-2.5 px-3.5 rounded-xl cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#862334]/10 font-Inter ${className}`}
    >
      {includeAll ? (
        <option value="ALL">All Departments</option>
      ) : (
        <option value="" disabled>
          Select a department
        </option>
      )}
      {DEPARTMENTS.map((department) => (
        <option key={department} value={department}>
          {department}
        </option>
      ))}
    </select>
  );
}