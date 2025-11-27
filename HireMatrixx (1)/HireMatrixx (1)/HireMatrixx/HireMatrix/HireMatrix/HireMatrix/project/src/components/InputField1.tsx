import React from 'react';
import { UseFormRegister } from 'react-hook-form';

interface InputFieldProps {
  id: string;
  name: string;
  label: string;
  type: string;
  placeholder?: string;
  register: UseFormRegister<any>;
  required?: boolean;
  maxLength?: number;
  error?: string;
  icon?: React.ReactNode;
}

export const InputField1: React.FC<InputFieldProps> = ({
  id,
  name,
  label,
  type,
  placeholder,
  register,
  required,
  maxLength,
  error,
  icon
}) => {
  return (
    <div className="space-y-1">
      <label htmlFor={id} className="block text-sm font-medium text-gray-700">
        {label}
      </label>
      <div className="mt-1 relative rounded-md shadow-sm">
        {icon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            {icon}
          </div>
        )}
        <input
          id={id}
          type={type}
          placeholder={placeholder}
          className={`block w-full ${icon ? 'pl-10' : 'pl-3'} pr-3 py-2 border ${error ? 'border-red-300' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
          {...register(name, {
            required: required ? `${label} is required` : false,
            maxLength: maxLength ? {
              value: maxLength,
              message: `${label} cannot exceed ${maxLength} characters`
            } : undefined
          })}
        />
      </div>
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
};