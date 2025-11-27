import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { UseFormRegister } from 'react-hook-form';
import { EmployerFormData } from '../types/employer';
import { LucideIcon } from 'lucide-react';
import React from 'react';

interface InputFieldProps {
  id: keyof EmployerFormData | string;
  name: string;
  label: string;
  type?: string;
  placeholder: string;
  required?: boolean;
  icon?: IconDefinition | LucideIcon;
  register?: UseFormRegister<EmployerFormData>;
  error?: string;
  maxLength?: number;
  pattern?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export function InputField({
  id,
  name,
  label,
  type = "text",
  placeholder,
  required = false,
  icon,
  register,
  error,
  maxLength,
  pattern,
  value,
  onChange,
}: InputFieldProps) {
  return (
    <div className="mb-4">
      <label htmlFor={id} className="block text-sm font-medium text-gray-700">
        {label}
        {required && <span className="text-red-500">*</span>}
      </label>
      <div className="relative mt-1">
        {/* Render Icon if provided */}
        {icon && (
          <div className="absolute left-3 top-3 text-gray-400">
            {"iconName" in icon ? (
              <FontAwesomeIcon icon={icon as IconDefinition} />
            ) : (
              React.createElement(icon as LucideIcon, { size: 18 }) // ✅ FIX: Properly render Lucide icons
            )}
          </div>
        )}
        <input
          type={type}
          id={id}
          placeholder={placeholder}
          required={required}
          maxLength={maxLength}
          pattern={pattern}
          // ✅ FIX: Conditionally spread `register`, otherwise pass `name`
          {...(register ? register(id as keyof EmployerFormData) : { name, value, onChange })}
          className={`block w-full pl-10 pr-3 py-2 border ${
            error ? "border-red-500" : "border-gray-300"
          } rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500`}
        />
        {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
      </div>
    </div>
  );
}
