import React, { useState, useRef, useEffect } from "react";
import { Check, ChevronDown } from "lucide-react";
import { DEPARTMENTS } from "../lib/departments";

// includeAll = the statistics filter; otherwise the field in the course popups.
export default function DepartmentSelect({
  value,
  onChange,
  includeAll = false,
  required = false,
  className = "w-full",
}) {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (ref.current && !ref.current.contains(event.target)) setIsOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const options = [
    ...(includeAll ? [{ value: "ALL", label: "All Departments" }] : []),
    ...DEPARTMENTS.map((name) => ({ value: name, label: name })),
  ];
  const selected = options.find((option) => option.value === value);

  // In the popups, match the text fields; the statistics filter stays compact.
  const textSize = includeAll ? "text-xs" : "text-sm";

  const buttonStyle = includeAll
    ? "bg-[#FDFBF7] border-[#EAE5D9] hover:border-[#862334]/40 text-gray-900 font-semibold py-2.5"
    : "bg-gray-50 border-gray-200 hover:bg-gray-100 text-gray-800 py-2";

  return (
    <div
      ref={ref}
      className={`relative font-Inter ${className}`}
      onKeyDown={(e) => e.key === "Escape" && setIsOpen(false)}
    >
      <button
        type="button"
        aria-label="Department"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
        className={`w-full px-3.5 border rounded-xl ${textSize} text-left flex items-center justify-between gap-2 transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#862334]/10 ${buttonStyle} ${
          isOpen ? "border-[#862334] ring-2 ring-[#862334]/10" : ""
        }`}
      >
        <span className={`truncate ${selected ? "" : "text-gray-400"}`}>
          {selected?.label || "Select a department"}
        </span>
        <ChevronDown
          className={`w-4 h-4 flex-shrink-0 transition-transform duration-150 ${
            isOpen ? "rotate-180 text-[#862334]" : "text-gray-400"
          }`}
        />
      </button>

      {/* Lets the form show its own "please fill out this field" message. */}
      {required && (
        <input
          tabIndex={-1}
          aria-hidden="true"
          required
          value={value}
          onChange={() => {}}
          className="absolute bottom-0 left-1/2 w-px h-px opacity-0 pointer-events-none"
        />
      )}

      {isOpen && (
        <div className="absolute left-0 right-0 top-full mt-1 bg-white border border-gray-200 rounded-xl shadow-lg py-1 z-50 max-h-48 overflow-y-auto animate-in fade-in zoom-in-95 duration-100">
          {options.map((option) => {
            const isSelected = value === option.value;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => {
                  if (!isSelected) onChange(option.value);
                  setIsOpen(false);
                }}
                className={`w-full text-left px-3.5 py-2 ${textSize} flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                  isSelected
                    ? "bg-[#862334] text-white"
                    : "text-gray-700 hover:bg-[#862334]/10 hover:text-[#862334]"
                }`}
              >
                <span>{option.label}</span>
                {isSelected && <Check className="w-3.5 h-3.5 text-white flex-shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}