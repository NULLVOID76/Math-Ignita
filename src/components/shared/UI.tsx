import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "primary" | "success" | "warning" | "danger";
  size?: "sm" | "md";
}

export function Badge({
  children,
  variant = "primary",
  size = "sm",
}: BadgeProps) {
  const variantClasses = {
    primary: "bg-blue-100 text-blue-700",
    success: "bg-green-100 text-green-700",
    warning: "bg-yellow-100 text-yellow-700",
    danger: "bg-red-100 text-red-700",
  };

  const sizeClasses = {
    sm: "px-2 py-1 text-xs",
    md: "px-3 py-1.5 text-sm",
  };

  return (
    <span
      className={`rounded-full font-semibold ${variantClasses[variant]} ${sizeClasses[size]}`}
    >
      {children}
    </span>
  );
}

interface StatProps {
  number: string;
  label: string;
  color?: "blue" | "purple" | "indigo" | "orange";
}

export function Stat({ number, label, color = "blue" }: StatProps) {
  const colorClasses = {
    blue: "text-blue-600",
    purple: "text-purple-600",
    indigo: "text-indigo-600",
    orange: "text-orange-600",
  };

  return (
    <div className="text-center">
      <div className={`text-4xl font-bold ${colorClasses[color]} mb-2`}>
        {number}
      </div>
      <p className="text-gray-600 font-semibold">{label}</p>
    </div>
  );
}

interface RatingProps {
  value: number;
  max?: number;
}

export function Rating({ value, max = 5 }: RatingProps) {
  return (
    <div className="flex">
      {[...Array(max)].map((_, i) => (
        <span
          key={i}
          className={`text-lg ${i < value ? "text-yellow-400" : "text-gray-300"}`}
        >
          ★
        </span>
      ))}
    </div>
  );
}

interface LoadingProps {
  text?: string;
}

export function Loading({ text = "Loading..." }: LoadingProps) {
  return (
    <div className="flex items-center justify-center py-8">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      <span className="ml-4 text-gray-600">{text}</span>
    </div>
  );
}
