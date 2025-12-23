import React from "react";

interface Props {
  children: React.ReactNode;
  className?: string;
}

export function Container({ children, className = "" }: Props) {
  return (
    <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${className}`}>
      {children}
    </div>
  );
}

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  bgColor?: "white" | "gray-50" | "gradient";
}

export function Section({
  children,
  className = "",
  id = "",
  bgColor = "white",
}: SectionProps) {
  const bgClasses = {
    white: "bg-white",
    "gray-50": "bg-gray-50",
    gradient: "bg-gradient-to-r from-blue-600 to-purple-600 text-white",
  };

  return (
    <section
      id={id}
      className={`py-20 px-4 sm:px-6 lg:px-8 ${bgClasses[bgColor]} ${className}`}
    >
      {children}
    </section>
  );
}

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  white?: boolean;
}

export function SectionTitle({
  title,
  subtitle,
  centered = true,
  white = false,
}: SectionTitleProps) {
  return (
    <div className={centered ? "text-center" : ""}>
      <h2
        className={`text-4xl lg:text-5xl font-bold mb-4 ${
          white ? "text-white" : "text-gray-900"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`text-xl ${white ? "text-blue-100" : "text-gray-600"}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  ...props
}: ButtonProps) {
  const variantClasses = {
    primary: "bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg disabled:opacity-50",
    secondary: "bg-gray-200 text-gray-900 hover:bg-gray-300",
    outline: "border-2 border-gray-300 text-gray-700 hover:border-blue-600 hover:text-blue-600",
  };

  const sizeClasses = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  return (
    <button
      className={`rounded-lg font-semibold transition-all duration-300 ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className = "", hover = true }: CardProps) {
  return (
    <div
      className={`bg-white rounded-2xl shadow-lg p-6 ${
        hover ? "hover:shadow-xl transition-shadow" : ""
      } ${className}`}
    >
      {children}
    </div>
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
