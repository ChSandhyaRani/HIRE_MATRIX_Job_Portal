import React from 'react';
import { LucideIcon } from 'lucide-react';

interface SelectFieldProps {
  id: string;
  name: string; // FIX: Add name to match the RegistrationForm usage
  label: string;
  options: { value: string; label: string }[];
  required?: boolean;
  icon?: LucideIcon;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}

export function SelectField({
  id,
  name,
  label,
  options,
  required = false,
  icon: Icon,
  value,
  onChange,
}: SelectFieldProps) {
  return (
    <div className="mb-4">
      <label htmlFor={id} className="block text-sm font-medium text-gray-700">
        {label}
        {required && <span className="text-red-500">*</span>}
      </label>
      <div className="relative mt-1">
        {Icon && <Icon className="absolute left-3 top-3 text-gray-400" size={18} />}
        <select
          id={id}
          name={name} // FIX: Ensure the name attribute is passed properly
          value={value}
          onChange={onChange}
          className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
