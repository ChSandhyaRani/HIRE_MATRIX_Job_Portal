import React from 'react';

interface LinkProps {
  href: string;
  children: React.ReactNode;
  variant?: 'default' | 'primary';
  external?: boolean;
}

export function Link({ href, children, variant = 'default', external = false }: LinkProps) {
  const baseStyles = "font-medium transition-colors duration-150";
  const variants = {
    default: "text-gray-600 hover:text-gray-900",
    primary: "bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700"
  };

  const props = external ? { target: "_blank", rel: "noopener noreferrer" } : {};

  return (
    <a 
      href={href}
      className={`${baseStyles} ${variants[variant]}`}
      {...props}
    >
      {children}
    </a>
  );
}